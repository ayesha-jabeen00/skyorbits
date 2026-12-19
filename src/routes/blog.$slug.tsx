import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageIntro, PrimaryCta, blogPosts } from "../components/SiteContent";

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => { if (!blogPosts.some((post) => post.slug === params.slug)) throw notFound(); },
  head: ({ params }) => {
    const article = blogPosts.find((post) => post.slug === params.slug);
    return article ? { meta: [
      { title: `${article.title} | Sky Orbits LLP` },
      { name: "description", content: article.excerpt },
      { property: "og:title", content: article.title },
      { property: "og:description", content: article.excerpt },
      { property: "og:image", content: `https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=1200&h=630&q=85` },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=1200&h=630&q=85` },
    ] } : { meta: [{ title: "Article not found | Sky Orbits LLP" }, { name: "robots", content: "noindex" }] };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { slug } = Route.useParams();
  const article = blogPosts.find((post) => post.slug === slug);
  if (!article) throw notFound();
  return <><PageIntro eyebrow={article.category} title={article.title} description={article.excerpt} /><article className="site-container max-w-3xl py-12 sm:py-16"><img src={`https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=1200&h=700&q=85`} alt="" width="1200" height="700" loading="lazy" className="mb-8 aspect-[12/7] w-full rounded-3xl object-cover" /><div className="mb-8 rounded-3xl border border-border bg-secondary/50 p-5 text-sm text-muted-foreground">General planning information only. Route availability, vehicle specifications and charges should be confirmed for each trip.</div><div className="space-y-6">{article.body.map((paragraph) => <p key={paragraph} className="text-base leading-8 text-foreground/85">{paragraph}</p>)}</div><Link to="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-primary"><ArrowLeft size={15} /> All guides</Link></article><PrimaryCta title="Planning your own route?" /></>;
}