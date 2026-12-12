import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocsShell from "@/components/docs-shell";
import { documentPages } from "@/lib/doc-content";
import { documentation, getDocument } from "@/lib/documents";

type DocsPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return documentation.map(({ slug }) => ({ slug: slug.split("/") }));
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const document = getDocument(slug.join("/"));

  return document
    ? { title: document.title, description: document.description }
    : {};
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const document = getDocument(path);
  const Content = documentPages[path];

  if (!document || !Content) {
    notFound();
  }

  return (
    <DocsShell currentPath={document.href}>
      <article className="article-content">
        <div className="article-breadcrumb">
          <span>Guides</span>
          <span aria-hidden="true">/</span>
          <span>{document.category}</span>
        </div>
        <div className="article-kicker">{document.category}</div>
        <h1>{document.title}</h1>
        <p className="article-description">{document.description}</p>
        <div className="article-meta">
          <span className="reading-dot" />
          {document.duration}
          <span className="meta-divider" />
          Updated for Prisma ORM 7
        </div>
        <div className="article-rule" />
        <div className="mdx-content">
          <Content />
        </div>
        <div className="article-next">
          <span className="card-kicker">KEEP GOING</span>
          <p>Ready to put your database to work?</p>
          <a href="https://www.prisma.io/docs" target="_blank" rel="noreferrer">
            Explore the Prisma reference <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    </DocsShell>
  );
}
