import travelPlansData from "../assets/travel-plans.json";
import { useState } from "react";
import TravelPlanCard from "./TravelPlanCard";

function TravelList() {
  const [travelPlans, setTravelPlans] = useState(travelPlansData);
  const deletePlan = (planId) => {
    const remainingPlans = travelPlans.filter((plan) => plan.id !== planId);
    setTravelPlans(remainingPlans);
  };
  return (
    <div>
      {travelPlans.map((plan) => (
        <TravelPlanCard key={plan.id} plan={plan} onDelete={deletePlan} />
      ))}
    </div>
  );
}

export default TravelList;
