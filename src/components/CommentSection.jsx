import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import CommentForm from "./CommentForm";

function CommentSection({ comments, onAddComment }) {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <section className="comments-section">
      <h3>Comments</h3>

      {isAuthenticated ? (
        <CommentForm onAddComment={onAddComment} />
      ) : (
        <p className="login-notice">
          Please <Link to="/login">log in</Link> to
          leave a comment.
        </p>
      )}

      <h4>Existing Comments:</h4>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id}>
              <strong>{comment.name}</strong>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default CommentSection;
