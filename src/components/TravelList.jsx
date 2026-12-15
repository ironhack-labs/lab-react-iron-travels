
import travelPlansData from "../assets/travel-plans.json";
import { useState, Fragment } from "react";
import TravelPlanCard from "./TravelPlanCards";

function TravelList() {
    const [plans, setPlans] = useState(travelPlansData);
    const [favorites, setFavorites] = useState([]);

    function handleDelete(id) {
        const updatedPlans = plans.filter((plan) => {
            return plan.id !== id;
        })
    setPlans(updatedPlans);
    }

    function addToFavorites(plan) {
        setFavorites([...favorites, plan]);
    }

  return (
    <div>
      {plans.map((plan) => {
        return (
        <Fragment key={plan.id}>
          <TravelPlanCard 
          plan={plan} 
          onDelete={handleDelete} 
          onFavorite={addToFavorites}
          />
        </Fragment>
        );
      })}

      <h2>Favorites</h2>

      {favorites.map((plan) => (
        <div key={plan.id}>
           <h3>{plan.destination}</h3>
        </div>
      ))}
    </div>
  );
}

export default TravelList;
