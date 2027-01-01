import React from "react";
import travelPlansData from "../assets/travel-plans.json";
import { useState } from "react";

export default function TravelList() {
  const [trip, setTrip] = useState(travelPlansData);

  return (
    <div>
      {trip.map((item) => {
        return (
          <div className="travel-card" key={item.id}>
            <div className="travel-image">
              <img src={item.image} alt={item.destination} />
            </div>

            <div className="travel-details">
              <h2>
                {item.destination}, {item.days}(Days)
              </h2>
              <p>{item.description}</p>
              <p>Price {item.totalCost} €</p>

              <span
                className={item.totalCost <= 350 ? "great-deal" : "travel-tags"}
              >
                {item.totalCost <= 350
                  ? "Great Deal"
                  : item.totalCost >= 1500
                    ? "Premium"
                    : null}
              </span>
              <span className="travel-inclusive">
                {item.allInclusive ? "All Inclusive" : null}
              </span>
              <button
                onClick={() =>
                  setTrip(trip.filter((travel) => item.id !== travel.id))
                }
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
