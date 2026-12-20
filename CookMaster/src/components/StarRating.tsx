type Props = {
    rating: number;
    onRatingChange: (rating: number) => void;
}

function StarRating(props: Props) {
    const rating = props.rating;
    const onRatingChange = props.onRatingChange;

    return (
        <div className="star-rating">
            {[1, 2, 3, 4, 5].map(star => (
                <button key={star}
                        type="button"
                        className={star <= rating ? "star active" : "star"}
                        onClick={() => onRatingChange(star)}>
                    *
                </button>
            ))}
        </div>
    );
}

export default StarRating;