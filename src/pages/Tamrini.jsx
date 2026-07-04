import { useState } from "react";
import StarRatings from "react-star-ratings";

function Tamrini() {
  const [rating, setRating] = useState(0);

  return (
    <div className="flex">
      <StarRatings
        rating={rating}
        starRatedColor="orange"
        changeRating={(newRating) => setRating(newRating)}
        numberOfStars={5}
        name="user-rating"
      />
      <p>{rating}</p>
    </div>
  );
}

export default Tamrini;
