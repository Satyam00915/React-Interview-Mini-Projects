import { useState } from "react";
import { FaStar } from "react-icons/fa";
import "./styles.css";

function StarRating({ stars = 5 }) {
  const [rating, setRating] = useState(0);
  const [hoverState, setHover] = useState(0);

  function getHandleClick(currentidx) {
    console.log(currentidx);
    setRating(currentidx);
  }

  function handleMouseEnter(currentidx) {
    console.log(currentidx);
    setHover(currentidx);
  }

  function handleMouseLeave() {
    setHover(rating);
  }

  return (
    <div className="star-rating">
      {[...Array(stars)].map((_, index) => {
        index += 1;

        return (
          <FaStar
            key={index}
            onClick={() => getHandleClick(index)}
            onMouseMove={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
            size={40}
            className={index <= (hoverState || rating) ? "active" : "inactive"}
          />
        );
      })}
    </div>
  );
}

export default StarRating;
