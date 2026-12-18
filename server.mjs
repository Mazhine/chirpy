import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const PORT = 3001;
const DB_PATH = path.resolve("db.json");

// Initialise db.json s'il n'existe pas encore
function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = {
      users: [
        {
          id: "u-1",
          username: "alice",
          password: "alice123",
          displayName: "Alice Martin",
          avatarUrl: "",
          bio: "Dev front-end.",
        },
      ],
      posts: [
        {
          id: "p-1",
          kind: "text",
          authorId: "u-1",
          content: "Bienvenue sur Chirpy avec base de données JSON !",
          createdAt: new Date().toISOString(),
          likes: 3,
          comments: 0,
        },
      ],
      follows: [],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
  }
  const db = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  if (!db.follows) db.follows = [];
  return db;
}

function writeDb(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// Token simple en base64 contenant l'id utilisateur
function makeToken(userId) {
  return Buffer.from(JSON.stringify({ userId })).toString("base64url");
}

function getUserFromAuth(req, db) {
  const auth = req.headers.authorization ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return null;
  try {
    const { userId } = JSON.parse(Buffer.from(token, "base64url").toString("utf-8"));
    return db.users.find((u) => u.id === userId) ?? null;
  } catch {
    return null;
  }
}

function sanitizeUser(u) {
  const { password: _, ...safe } = u;
  return safe;
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function send(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  });
  res.end(data !== undefined ? JSON.stringify(data) : "");
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204);

  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
  const db = readDb();

  // --- AUTH ---
  if (req.method === "POST" && url.pathname === "/auth/register") {
    const { username, password, displayName } = await readBody(req);
    if (!username || !password) return send(res, 400, { error: "Champs requis" });
    if (db.users.some((u) => u.username === username)) {
      return send(res, 409, { error: "Nom d'utilisateur déjà pris" });
    }
    const newUser = {
      id: `u-${crypto.randomUUID().slice(0, 6)}`,
      username,
      password,
      displayName: displayName || username,
      avatarUrl: "",
      bio: "Nouveau sur Chirpy.",
    };
    db.users.push(newUser);
    writeDb(db);
    return send(res, 201, { token: makeToken(newUser.id), user: sanitizeUser(newUser) });
  }

  if (req.method === "POST" && url.pathname === "/auth/login") {
    const { username, password } = await readBody(req);
    const user = db.users.find((u) => u.username === username && u.password === password);
    if (!user) return send(res, 401, { error: "Identifiants invalides" });
    return send(res, 200, { token: makeToken(user.id), user: sanitizeUser(user) });
  }

  if (req.method === "GET" && url.pathname === "/auth/me") {
    const user = getUserFromAuth(req, db);
    if (!user) return send(res, 401, { error: "Non authentifié" });
    return send(res, 200, sanitizeUser(user));
  }

  // --- POSTS ---
  if (req.method === "GET" && url.pathname === "/posts") {
    const enriched = db.posts.map((p) => {
      const author = db.users.find((u) => u.id === p.authorId) ?? db.users[0];
      return { ...p, author: sanitizeUser(author) };
    });
    return send(res, 200, enriched);
  }

  const user = getUserFromAuth(req, db);
  if (!user) return send(res, 401, { error: "Non authentifié" });

  // --- FOLLOWS ---
  if (req.method === "GET" && url.pathname === "/follows") {
    const targetUsername = url.searchParams.get("username");
    const targetUser = targetUsername
      ? db.users.find((u) => u.username === targetUsername)
      : user;
    if (!targetUser) return send(res, 200, []);
    const ids = db.follows.filter((f) => f.followerId === targetUser.id).map((f) => f.followingId);
    return send(res, 200, ids);
  }

  const followMatch = url.pathname.match(/^\/users\/([^/]+)\/follow$/);
  if (req.method === "POST" && followMatch) {
    const targetId = followMatch[1];
    const idx = db.follows.findIndex((f) => f.followerId === user.id && f.followingId === targetId);
    if (idx === -1) {
      db.follows.push({ followerId: user.id, followingId: targetId });
    } else {
      db.follows.splice(idx, 1);
    }
    writeDb(db);
    return send(res, 200, { following: idx === -1 });
  }

  if (req.method === "POST" && url.pathname === "/posts") {
    const { content } = await readBody(req);
    if (!content) return send(res, 400, { error: "Contenu requis" });
    const post = {
      id: `p-${crypto.randomUUID().slice(0, 6)}`,
      kind: "text",
      authorId: user.id,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
    };
    db.posts.unshift(post);
    writeDb(db);
    return send(res, 201, { ...post, author: sanitizeUser(user) });
  }

  const likeMatch = url.pathname.match(/^\/posts\/([^/]+)\/like$/);
  if (req.method === "POST" && likeMatch) {
    const post = db.posts.find((p) => p.id === likeMatch[1]);
    if (!post) return send(res, 404, { error: "Post introuvable" });
    post.likes += 1;
    writeDb(db);
    const author = db.users.find((u) => u.id === post.authorId) ?? user;
    return send(res, 200, { ...post, author: sanitizeUser(author) });
  }

  const postMatch = url.pathname.match(/^\/posts\/([^/]+)$/);
  if (postMatch) {
    const idx = db.posts.findIndex((p) => p.id === postMatch[1]);
    if (idx === -1) return send(res, 404, { error: "Post introuvable" });
    if (db.posts[idx].authorId !== user.id) return send(res, 403, { error: "Interdit" });

    if (req.method === "PATCH") {
      const { content } = await readBody(req);
      db.posts[idx].content = content;
      writeDb(db);
      return send(res, 200, { ...db.posts[idx], author: sanitizeUser(user) });
    }
    if (req.method === "DELETE") {
      db.posts.splice(idx, 1);
      writeDb(db);
      return send(res, 204);
    }
  }

  send(res, 404, { error: "Route introuvable" });
});

server.listen(PORT, () => {
  console.log(`Backend + DB JSON prêt sur http://localhost:${PORT}`);
});
