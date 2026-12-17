import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

// Mise en page à 3 zones : Layout ne connaît pas ses enfants, il reçoit des ReactNode.
export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <header className="layout__header">{header}</header>
      <div className="layout__body">
        <main className="layout__main">{children}</main>
        <aside className="layout__sidebar">{sidebar}</aside>
      </div>
    </div>
  );
}
