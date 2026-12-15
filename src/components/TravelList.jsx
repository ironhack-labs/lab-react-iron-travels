import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";
import TravelPlanCard from "./TravelPlanCards.jsx";

function TravelList() {
  const [plans, setPlans] = useState(travelPlansData);
  const [favorites, setFavorites] = useState([]);

  function handleDelete(id) {
    const updatedPlans = plans.filter((plan) => plan.id !== id);
    setPlans(updatedPlans);
  }

  function addToFavorites(plan) {
    let isFavorite = false;

    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i].id === plan.id) {
        isFavorite = true;
      }
    }

    if (!isFavorite) {
      setFavorites([...favorites, plan]);
    }
  }

  return (
    <div className="travel-layout">
      <div className="travel-list">
        <h2>Travel Plans</h2>

        {plans.map((plan) => {
          let isFavorite = false;

          for (let i = 0; i < favorites.length; i++) {
            if (favorites[i].id === plan.id) {
              isFavorite = true;
            }
          }

          return (
            <TravelPlanCard
              key={plan.id}
              plan={plan}
              onDelete={handleDelete}
              onFavorite={addToFavorites}
              isFavorite={isFavorite}
            />
          );
        })}
      </div>

      <div className="favorites-list">
        <h2>Favorites ❤️</h2>

        {favorites.map((plan) => (
          <TravelPlanCard
            key={plan.id}
            plan={plan}
            isFavoriteList={true}
          />
        ))}
      </div>
    </div>
  );
}

export default TravelList;
