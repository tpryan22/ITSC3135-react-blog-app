
import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <button
      type="button"
      className={`like-button ${liked ? "liked" : ""}`}
      onClick={handleLike}
      aria-pressed={liked}
    >
      {liked ? "♥ Liked" : "♡ Like"}
    </button>
  );
}

export default LikeButton;
