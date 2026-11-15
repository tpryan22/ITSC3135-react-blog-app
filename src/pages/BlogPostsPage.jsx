import { useState, useEffect } from "react";
import BlogPost from "../components/BlogPost";

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch blog posts.");
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching posts:", error);
          setError("Unable to load blog posts. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  return (
    <>
      <h1>My Blog Posts</h1>

      {loading && <p>Loading blog posts...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && posts.map((post) => (
        <BlogPost key={post.id} post={post} />
      ))}

      <section className="about-card">
        <h2>About My Blog</h2>
        <p>
          Welcome! This blog is where I share my
          journey learning programming, building
          projects, and exploring web development.
        </p>
      </section>
    </>
  );
}

export default BlogPostsPage;
