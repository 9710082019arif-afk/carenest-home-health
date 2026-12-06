import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { buildPageSeo, absoluteUrl } from "@/lib/seo";
import { COMPANY } from "@/data/content";
import { getBlogPost, BLOG_POSTS } from "@/data/blog";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <Layout>
        <SEOHead seo={buildPageSeo({ title: "Article not found", description: "This CareNest article does not exist.", path: "/blog", noindex: true })} />
        <main className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="text-2xl font-semibold">Article not found</h1>
          <Link to="/blog" className="mt-4 inline-block text-[#0D3B66] underline">Back to guides</Link>
        </main>
      </Layout>
    );
  }

  const seo = buildPageSeo({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: post.keywords,
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: COMPANY.name },
    publisher: { "@type": "Organization", name: COMPANY.name, url: COMPANY.website },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <Layout>
      <SEOHead seo={seo} />
      {typeof document !== "undefined" && !document.getElementById("carenest-article-schema") ? (
        <script type="application/ld+json" id="carenest-article-schema-react" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ) : null}
      <article className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-xs uppercase tracking-wide text-slate-500">{post.category} · {post.date}</p>
        <h1 className="mt-2 text-3xl font-semibold text-[#0D3B66]">{post.title}</h1>
        {post.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 text-slate-800 leading-relaxed">{p}</p>
        ))}
        <h2 className="mt-8 text-xl font-medium text-[#0D3B66]">Common questions</h2>
        {post.faqs.map((f) => (
          <div key={f.q} className="mt-4">
            <h3 className="font-medium">{f.q}</h3>
            <p className="mt-1 text-slate-700">{f.a}</p>
          </div>
        ))}
        <p className="mt-8">
          <Link to={post.servicePath} className="text-[#0D3B66] underline">Related service page</Link>
          {" · "}
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="text-[#0D3B66] underline">Call {COMPANY.phone}</a>
          {" · "}
          <a href={`https://wa.me/${COMPANY.whatsapp}`} className="text-[#0D3B66] underline" target="_blank" rel="noreferrer">WhatsApp</a>
        </p>
        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-medium">More guides</h2>
            <ul className="mt-2 list-disc pl-5">
              {related.map((r) => (
                <li key={r.slug}><Link to={`/blog/${r.slug}`} className="text-[#0D3B66] underline">{r.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </Layout>
  );
};

export default BlogPost;
