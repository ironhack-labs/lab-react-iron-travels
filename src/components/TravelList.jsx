import { useState } from 'react';
import travelPlansData from "../assets/travel-plans.json";

function TravelList() {
  const [travel, setTravel] = useState(travelPlansData);

  const deleteTravel = (planId) => {
    const filteredTravel = travel.filter((item) => {
      return item.id !== planId;
    });

    setTravel(filteredTravel);
  };

  return (
    <div className="TravelList">
      {travel.map((plan) => (
        <div key={plan.id} className="travel-card">
          <img src={plan.image} alt={plan.destination} />

          <div className="travel-details">
            <h2>
              {plan.destination} ({plan.days} Days)
            </h2>
            <p className="description">{plan.description}</p>
            <p>
              <strong>Price:</strong> {plan.totalCost} €
            </p>

            <div className="labels">
              {plan.totalCost <= 350 && (
                <span className="label deal">Great Deal</span>
              )}
              {plan.totalCost >= 1500 && (
                <span className="label premium">Premium</span>
              )}
              {plan.allInclusive && (
                <span className="label inclusive">All-Inclusive</span>
              )}
            </div>

            <button className = "delete-btn" onClick={() => deleteTravel(plan.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TravelList;

