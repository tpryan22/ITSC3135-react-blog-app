import { Link } from "react-router";
import LikeButton from "./LikeButton";

function BlogPost({ post }) {
  return (
    <article className="blog-card">
      <h2>
        <Link className="post-link" to={`/posts/${post.id}`}>
          {post.title}
        </Link>
      </h2>

      <p className="post-content">
        {post.body.length > 150
          ? post.body.slice(0, 150) + "..."
          : post.body}
      </p>

      <LikeButton />

      <p>
        <Link className="read-more" to={`/posts/${post.id}`}>
          Read Full Post & Comments →
        </Link>
      </p>
    </article>
  );
}

export default BlogPost;
