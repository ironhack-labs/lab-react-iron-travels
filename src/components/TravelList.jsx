import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";
import FavoritePlanCard from "./FavoritePlanCard";
import TravelPlanCard from "./TravelPlanCard";
export default function TravelList() {
  const [plans, setPlans] = useState(travelPlansData);
  const [favorites, setFavorites] = useState([]);

  const deletePlan = (planId) => {
    const filteredPlans = plans.filter((plan) => {
      return plan.id !== planId;
    });
    setPlans(filteredPlans);
  };

  const favoritePlan = (likedId) => {
    const isAlreadyFavorited = favorites.some((plan) => plan.id === likedId);
    if (isAlreadyFavorited) return;
    const likedPlans = plans.find((plan) => {
      return plan.id === likedId;
    });

    setFavorites([...favorites, likedPlans]);
  };

  return (
    <div className="grid">
      <div>
        {plans.map((plan) => (
          <TravelPlanCard
            key={plan.id}
            plan={plan}
            deletePlan={deletePlan}
            favoritePlan={favoritePlan}
          />
        ))}
      </div>
      <div>
        <h2>Favorites</h2>
        {favorites.map((likedPlan) => (
          <FavoritePlanCard key={likedPlan.id} likedPlan={likedPlan} />
        ))}
      </div>
    </div>
  );
}
