import React from "react";
import travelPlansData from "../assets/travel-plans.json";
import { useState } from "react";

export default function TravelList() {
  const [travelPlans, setTravelPlans] = useState(travelPlansData);

  return (
    <div>
      {travelPlans.map((travelPlan) => {
        return (
          <div className="travel-card" key={travelPlan.id}>
            <div className="travel-image">
              <img src={travelPlan.image} alt={travelPlan.destination} />
            </div>

            <div className="travel-details">
              <h2>
                {travelPlan.destination}, {travelPlan.days}(Days)
              </h2>
              <p>{travelPlan.description}</p>
              <p>Price {travelPlan.totalCost} €</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
