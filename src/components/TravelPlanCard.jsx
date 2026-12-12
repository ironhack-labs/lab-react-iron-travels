function TravelPlanCard({ plan, onDelete }) {
  return (
    <div>
      <img src={plan.image} alt={plan.destination} width="250" />
      <h3>
        {plan.destination} ({plan.days} days)
      </h3>
      <p>{plan.description}</p>
      <p>
        <strong>Price:</strong> {plan.totalCost} €
      </p>
      <div>
        {plan.totalCost <= 350 && <span className="label">Great Deal</span>}
        {plan.totalCost >= 1500 && <span className="label">Premium</span>}
        {plan.allInclusive && <span className="label">All Inclusive</span>}
      </div>
      <button onClick={() => onDelete(plan.id)}>Delete</button>
    </div>
  );
}

export default TravelPlanCard;
