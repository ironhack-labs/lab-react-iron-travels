function TravelPlanCard({plan, onDelete, onFavorite}) {


    return (
      <div>
            <img src={plan.image} alt={plan.destination} />

            <h2>{plan.destination}</h2> 

            {plan.totalCost <= 350 && (
                <span>Great Deal</span>
                )}
                
            {plan.totalCost >= 1500 && (
                <span>Premium</span>
                )}

            {plan.allInclusive && (
                <span>All Inclusive</span>
                )}

            <p>{plan.description}</p>

            <p>{plan.days} days</p>

            <p>€{plan.totalCost}</p>

            <button onClick={() => onDelete(plan.id)}>
                Delete
            </button>
            
            <button onClick={() => onFavorite(plan)}>
                ♡
            </button>
          </div>
    )
}

export default TravelPlanCard;