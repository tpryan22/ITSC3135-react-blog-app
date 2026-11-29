import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import LikeButton from "../components/LikeButton";
import CommentSection from "../components/CommentSection";

function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPostDetails() {
      try {
        setLoading(true);
        setError("");
        setPost(null);
        setAuthor(null);
        setComments([]);

        // Fetch the selected blog post
        const postResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controller.signal }
        );

        if (!postResponse.ok) {
          throw new Error("Failed to load the post.");
        }

        const postData = await postResponse.json();

        if (!postData.id) {
          throw new Error("Post not found.");
        }

        // Fetch the author and comments
        const [authorResponse, commentsResponse] =
          await Promise.all([
            fetch(
              `https://jsonplaceholder.typicode.com/users/${postData.userId}`,
              { signal: controller.signal }
            ),
            fetch(
              `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
              { signal: controller.signal }
            )
          ]);

        if (!authorResponse.ok || !commentsResponse.ok) {
          throw new Error("Failed to load post details.");
        }

        const [authorData, commentsData] = await Promise.all([
          authorResponse.json(),
          commentsResponse.json()
        ]);

        if (!controller.signal.aborted) {
          setPost(postData);
          setAuthor(authorData);
          setComments(commentsData);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching post:", error);
          setError("Unable to load this post. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPostDetails();

    return () => controller.abort();
  }, [id]);

  // Submit a new comment to the API
  async function handleAddComment(newComment) {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          postId: Number(id),
          name: newComment.name,
          body: newComment.text
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to post comment.");
    }

    const savedComment = await response.json();

    // Add the successful response to the displayed comments
    setComments((previousComments) => [
      ...previousComments,
      {
        ...savedComment,
        id: `local-${Date.now()}-${Math.random()}`,
        postId: Number(id),
        name: newComment.name,
        body: newComment.text
      }
    ]);
  }

  if (loading) {
    return <p>Loading post and comments...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="error-message">{error}</p>
        <Link to="/posts">Back to Blog Posts</Link>
      </div>
    );
  }

  if (!post) {
    return <p>Post not found.</p>;
  }

  return (
    <article className="blog-card">
      <Link to="/posts">← Back to All Posts</Link>

      <h2>{post.title}</h2>

      {author && (
        <div className="post-details">
          <p><strong>Author:</strong> {author.name}</p>
          <p><strong>Email:</strong> {author.email}</p>
          <p><strong>Website:</strong> {author.website}</p>
        </div>
      )}

      <p className="post-content">{post.body}</p>

      <LikeButton />

      <CommentSection
        comments={comments}
        onAddComment={handleAddComment}
      />
    </article>
  );
}

export default IndividualPostPage;
