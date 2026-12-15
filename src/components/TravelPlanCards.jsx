import { useState } from "react";

const colors = ["purple", "blue", "green", "yellow", "orange", "red"];

function TravelPlanCard({
  plan,
  onDelete,
  onFavorite,
  isFavorite,
  isFavoriteList
}) {
  const [colorIndex, setColorIndex] = useState(0);

  function handleFavorite() {
    onFavorite(plan);
    setColorIndex((colorIndex + 1) % colors.length);
  }

  return (
    <div className="travel-card">
      <img src={plan.image} alt={plan.destination} />

      <h2>{plan.destination}</h2>

      {plan.totalCost <= 350 && <span>Great Deal</span>}
      {plan.totalCost >= 1500 && <span>Premium </span>}
      {plan.allInclusive && <span>All Inclusive</span>}

      <p>{plan.description}</p>

      <p>{plan.days} days</p>

      <p>€{plan.totalCost}</p>

      {!isFavoriteList && (
        <>
          <button className="delete-btn" onClick={() => onDelete(plan.id)}>
            Delete
          </button>

          {isFavorite ? (
            <button disabled>❤️</button>
          ) : (
            <button
              onClick={handleFavorite}
              style={{ backgroundColor: colors[colorIndex] }}
            >
              ♡
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default TravelPlanCard;