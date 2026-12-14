import {useState} from 'react'
import travelPlanData from '../assets/travel-plans.json'

export default function TravelList() {
    const [travelPlans, setTravelPlans] = useState(travelPlanData);

    const deleteTravelPlan = (id) => {
        setTravelPlans(travelPlans.filter((plan) => plan.id !== id))
    }

  return (
    <ul>
        {travelPlans.map((plan) => (
            <li key={plan.id}>
                <img src={plan.image} alt={plan.destination} />
                <div>
                    <h2>{plan.destination} ({plan.days} Days)
                    </h2>
                    <p>{plan.description}</p>
                    <p>Price: {plan.totalCost} €</p>

                    {plan.totalCost <= 350 && <span>Great Deal</span>}
                    {plan.totalCost >= 1500 && <span>Premium</span>}
                    {plan.allInclusive && <span>All Inclusive</span>}

                    <button onClick={() => deleteTravelPlan(plan.id)}>Delete</button>
                </div>
            </li>
            )) }
    </ul>
  )
}
