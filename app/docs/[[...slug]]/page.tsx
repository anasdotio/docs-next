import type { Metadata } from "next";
import Link from "next/link";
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
        </div>
        <div className="article-rule" />
        <div className="mdx-content">
          <Content />
        </div>
        <div className="article-next">
          <span className="card-kicker">KEEP GOING</span>
          <p>Looking for another topic?</p>
          <Link href="/">
            Browse all guides <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </DocsShell>
  );
}
