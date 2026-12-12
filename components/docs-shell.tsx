"use client";

import Fuse from "fuse.js";
import {
  ArrowUpRight,
  BookOpen,
  Command,
  Database,
  FileCode2,
  Menu,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { documentation } from "@/lib/documents";

type DocsShellProps = {
  children: ReactNode;
  currentPath: string;
};

const searchIndex = new Fuse(documentation, {
  keys: ["title", "description", "category", "tags"],
  threshold: 0.35,
  ignoreLocation: true,
});

export default function DocsShell({
  children,
  currentPath,
}: DocsShellProps) {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const results = useMemo(
    () => (query.trim() ? searchIndex.search(query.trim()).slice(0, 5) : []),
    [query],
  );

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }

      if (event.key === "Escape") {
        setQuery("");
        searchRef.current?.blur();
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const groups = ["Start here", "Node.js", "Prisma", "PostgreSQL"];

  return (
    <div className="docs-app">
      <header className="topbar">
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link className="brand" href="/" aria-label="Fieldnotes home">
          <span className="brand-mark">
            <BookOpen size={17} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>fieldnotes</span>
          <span className="brand-divider" />
          <span className="brand-subtitle">docs</span>
        </Link>

        <div className="topbar-right">
          <div className="search-wrap">
            <Search size={16} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search the docs..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search documentation"
              aria-expanded={results.length > 0}
              aria-controls="search-results"
              onBlur={() => {
                window.setTimeout(() => setQuery(""), 180);
              }}
            />
            <kbd>
              <Command size={11} aria-hidden="true" /> K
            </kbd>
            {results.length > 0 && (
              <ul className="search-results" id="search-results">
                {results.map(({ item }) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setQuery("")}
                    >
                      <span className="search-result-icon">
                        <FileCode2 size={16} aria-hidden="true" />
                      </span>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.category}</small>
                      </span>
                      <ArrowUpRight
                        className="search-result-arrow"
                        size={14}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query.trim() && results.length === 0 && (
              <div className="search-empty" role="status">
                No guides found for “{query}”
              </div>
            )}
          </div>
          <a
            className="topbar-link"
            href="https://www.prisma.io/docs"
            target="_blank"
            rel="noreferrer"
          >
            Prisma docs <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </header>

      {mobileOpen && (
        <button
          type="button"
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="docs-body">
        <aside className={`sidebar${mobileOpen ? " sidebar-open" : ""}`}>
          <div className="sidebar-intro">
            <span className="sidebar-label">DOCUMENTATION</span>
            <p>Data tools, made approachable.</p>
          </div>
          <nav aria-label="Documentation navigation">
            {groups.map((group) => {
              const items = documentation.filter(
                (document) => document.category === group,
              );
              if (!items.length) return null;

              return (
                <div className="nav-group" key={group}>
                  <span className="nav-group-title">{group}</span>
                  {items.map((document) => (
                    <Link
                      className={`nav-link${currentPath === document.href ? " nav-link-active" : ""}`}
                      href={document.href}
                      key={document.slug}
                      aria-current={
                        currentPath === document.href ? "page" : undefined
                      }
                      onClick={() => setMobileOpen(false)}
                    >
                      {document.category === "PostgreSQL" ? (
                        <Database size={15} aria-hidden="true" />
                      ) : (
                        <FileCode2 size={15} aria-hidden="true" />
                      )}
                      <span>{document.title}</span>
                    </Link>
                  ))}
                </div>
              );
            })}
          </nav>
          <div className="sidebar-bottom">
            <div className="sidebar-status">
              <span className="status-dot" />
              <span>Prisma ORM 7 guides</span>
            </div>
            <span className="sidebar-caption">Built for builders, by builders.</span>
          </div>
        </aside>
        <main className="main-panel">{children}</main>
      </div>
    </div>
  );
}
