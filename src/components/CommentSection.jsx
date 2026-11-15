import CommentForm from "./CommentForm";

function CommentSection({ comments, onAddComment }) {
  return (
    <section className="comments-section">
      <h3>Comments</h3>

      <CommentForm onAddComment={onAddComment} />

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
