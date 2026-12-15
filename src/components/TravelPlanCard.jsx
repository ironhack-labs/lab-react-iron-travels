export default function TravelPlanCard({ plan, deletePlan, favoritePlan }) {
  const { image, destination, days, description, totalCost, allInclusive, id } =
    plan;
  return (
    <div className="card">
      <div className="image-column">
        <img src={image} alt="image" />
      </div>
      <div className="text-column">
        <h2>
          {destination}
          <span>{` (${days} days)`}</span>
        </h2>
        <p>
          <i>{description}</i>
        </p>
        <p>
          <strong>Price:</strong>
          <span>{` ${totalCost} €`}</span>
        </p>

        <p>
          {totalCost <= 350 && <span className="green-card">Great Deal</span>}
          {totalCost >= 1500 && <span className="blue-card">Premium</span>}
          {allInclusive && <span className="blue-card">All Inclusive</span>}
        </p>
        <div className="buttons-card">
          <button onClick={() => deletePlan(id)}>Delete</button>
          <button onClick={() => favoritePlan(id)}>♡</button>
        </div>
      </div>
    </div>
  );
}
