import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";

function TravelList() {
    const [travelPlans, setTravelPlan] = useState(travelPlansData)
    const deletePlan = (id) => {
     const filteredplans = travelPlans.filter((plan) => plan.id !== id);
     setTravelPlan(filteredplans);
    };


    return (
        <ul>
            {travelPlans.map((plan) => ( 
                <li key={plan.id} className="card">
                    <img src={plan.image} alt={plan.destination} width="200" />
                    <div>
                    <h3>{plan.destination} ({plan.days} Days)</h3>
                    <p><em>{plan.description}</em></p>
                    <p><strong>Price:</strong> {plan.totalCost} €</p>
                    
                    {plan.totalCost <= 350 && <span className="label great">Great Deal</span>} 
                    {plan.totalCost >= 1500 && <span className="label premium">Premium</span>}
                    {plan.allInclusive && <span className="label inclusive">All Inclusive</span>}

                    <button className="delete-btn" onClick={() => deletePlan(plan.id)}>Delete</button>
                    </div>
                </li>
            ))}
        </ul>
    );
}


export default TravelList;