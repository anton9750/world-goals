import { useState } from "react";

export const FavoriteColor = () => {
  // Destructuring af useState variable og setter
  const [color, setColor] = useState<string>("");
  
  return (
    <>
      <h1>min favorit farve er {color}!</h1>
      <button type="button" onClick={() => setColor("blue")}>
        blå
      </button>
    </>
  );
};

