import { NutritionInfo } from "../models/NutritionInfo";

type Props = {
    nutrition: NutritionInfo;
    compact: boolean;
}

function NutritionBadge(props: Props) {
    const nutrition = props.nutrition;
    const compact = props.compact;

    return (
        <div className="nutrition-badge">
            <p>{nutrition.calories} kcal</p>

            {!compact && (
                <div className="nutrition-details">
                    <p>Białko: {nutrition.protein}</p>
                    <p>Tłuszcze: {nutrition.fat}</p>
                    <p>Węglowodany: {nutrition.carbs}</p>
                </div>
            )}
        </div>
    );
}

export default NutritionBadge;