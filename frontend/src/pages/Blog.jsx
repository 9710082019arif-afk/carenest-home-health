import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { buildPageSeo } from "@/lib/seo";
import { BLOG_POSTS } from "@/data/blog";

const Blog = () => {
  const seo = buildPageSeo({
    title: "Home Healthcare Guides for Pune & PCMC",
    description: "Practical guides on nursing care, patient care, elder care and home healthcare costs in Pune and Pimpri-Chinchwad.",
    path: "/blog",
    keywords: "home healthcare Pune, nursing care at home Pune, elder care Pune",
  });

  return (
    <Layout>
      <SEOHead seo={seo} />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-semibold text-[#0D3B66]">Home healthcare guides</h1>
        <p className="mt-3 text-slate-700">
          Practical notes for families arranging Nursing Care, Patient Care or Elder Care at home in Pune and PCMC.
        </p>
        <ul className="mt-8 space-y-6">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="border-b border-slate-200 pb-6">
              <p className="text-xs uppercase tracking-wide text-slate-500">{post.category} · {post.date}</p>
              <h2 className="mt-1 text-xl font-medium">
                <Link to={`/blog/${post.slug}`} className="text-[#0D3B66] hover:underline">{post.title}</Link>
              </h2>
              <p className="mt-2 text-slate-700">{post.description}</p>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
};

export default Blog;
