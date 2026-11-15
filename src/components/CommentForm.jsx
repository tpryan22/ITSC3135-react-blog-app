import { useState } from "react";

function CommentForm({ onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    // Validate the form inputs
    if (!name.trim() || !comment.trim()) {
      setError("Please enter your name and comment.");
      setSuccess("");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await onAddComment({
        name: name.trim(),
        text: comment.trim()
      });

      // Clear the form after successful submission
      setName("");
      setComment("");
      setSuccess("Comment posted successfully!");
    } catch (error) {
      console.error("Error posting comment:", error);
      setError("Unable to post comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment-name">Name:</label>
      <input
        type="text"
        id="comment-name"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="comment-text">Comment:</label>
      <textarea
        id="comment-text"
        placeholder="Write your comment..."
        rows="4"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        required
      />

      <button
        type="submit"
        className="submit-button"
        disabled={submitting}
      >
        {submitting ? "Posting..." : "Submit Comment"}
      </button>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
    </form>
  );
}

export default CommentForm;
