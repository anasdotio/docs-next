import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Braces,
  Database,
  Layers3,
  Server,
  Sparkles,
} from "lucide-react";
import DocsShell from "@/components/docs-shell";
import { documentation } from "@/lib/documents";

const icons = [Braces, Layers3, Database, Server, Boxes];

export default function Home() {
  return (
    <DocsShell currentPath="/">
      <div className="home-content">
        <div className="eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          A practical field guide
        </div>
        <h1 className="home-title">
          Build with data.
          <br />
          <span>Skip the guesswork.</span>
        </h1>
        <p className="home-intro">
          Straightforward, copy-ready guides to connect Prisma and PostgreSQL
          to your Node.js and Next.js projects.
        </p>
        <div className="home-actions">
          <Link className="button button-primary" href="/docs/getting-started">
            Start with the basics <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <span className="updated-note">Made for your next project</span>
        </div>

        <div className="quickstart-card">
          <div className="quickstart-icon">
            <Database size={18} aria-hidden="true" />
          </div>
          <div className="quickstart-copy">
            <span className="card-kicker">QUICK START</span>
            <strong>Have a database running in minutes</strong>
            <span>Start PostgreSQL locally, then wire in Prisma.</span>
          </div>
          <Link
            href="/docs/postgres/docker-compose"
            className="text-link"
            aria-label="Open Docker Compose quick start"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="section-heading">
          <div>
            <span className="card-kicker">THE GUIDES</span>
            <h2>Choose your starting point</h2>
          </div>
          <span className="guide-count">{documentation.length} guides</span>
        </div>
        <div className="guide-grid">
          {documentation.map((guide, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Link className="guide-card" href={guide.href} key={guide.slug}>
                <span className="guide-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="guide-category">{guide.category}</span>
                <strong>{guide.title}</strong>
                <span className="guide-description">{guide.description}</span>
                <span className="guide-footer">
                  {guide.duration}
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
        <footer className="home-footer">
          <span>Small steps. Solid foundations.</span>
          <a href="https://www.prisma.io/docs" target="_blank" rel="noreferrer">
            Prisma docs <ArrowRight size={13} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </DocsShell>
  );
}
