import { useState } from "react";

export const LikeButton = () => {
  const [isLiked, setIsLiked] = useState<boolean>(false);

  return (
    <button
      onClick={() => setIsLiked(!isLiked)}
      className={isLiked ? "liked" : "not-liked"}
    >
      {isLiked ? "Liked" : "Like"}
    </button>
  );
};

