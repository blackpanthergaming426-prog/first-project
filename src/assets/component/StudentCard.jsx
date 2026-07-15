import { useState } from "react";
import pic from "../../assets/hero.png";

export function StudentCard({ name, course, age, onDelete, onLike }) {
  const [hide, setHide] = useState(false);
  const [countLike, setCountLike] = useState(0);

  function hiddenCard() {
    setHide((prev) => !prev);
  }

  function likes() {
    setCountLike((prev) => prev + 1);
    onLike();
  }

  return (
    <div className="card" style={{ width: "20rem" }}>
      <img src={pic} className="card-img-top" alt="" />

      <div className="card-body">
        <h5 className="card-title">Student Card</h5>

        {!hide && (
          <>
            <p>{name}</p>
            <p>{course}</p>
            <p>{age}</p>
          </>
        )}

        <button onClick={likes}>
          Likes {countLike}
        </button>

        <button onClick={hiddenCard}>
          {hide ? "Show" : "Hide"}
        </button>

        <button onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}