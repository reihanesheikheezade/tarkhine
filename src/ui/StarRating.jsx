function StarRating({ rating, onRate }) {

  
  return (
    <div className="flex gap-1 flex-row-reverse">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRate(star)}
          className={`text-xl  ${
            star <= rating ? "text-yellow-400 " : "text-gray-300"
          }`}
        >
          *
        </button>
      ))}
    </div>
  );
}

export default StarRating;

//  <MdOutlineStarOutline />
// <MdOutlineStarPurple500 />
