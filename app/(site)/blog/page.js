import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import Reveal from "@/components/Reveal";
import { getPosts } from "@/lib/blog";
export const revalidate = 60;
export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        eyebrow="NOTES FOR THE JOURNEY"
        title={
          <>
            The Healing Experience <em>blog.</em>
          </>
        }
        text="Thoughts, tools, and gentle reminders for your continued growth and wellbeing."
      />
      <section className="section-pad">
        {posts.length === 0 ? (
          <p className="blog-empty">No posts yet. Please check back soon.</p>
        ) : (
          <div className="blog-grid blog-grid-page">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <BlogCard post={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
