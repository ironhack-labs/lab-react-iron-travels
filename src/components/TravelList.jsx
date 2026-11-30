import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";

import "./TravelList.css"

function TravelList() {
    
  const [travels, setTravels] = useState(travelPlansData)
    
    return (
        <ul className="travels">
            {travels.map((travel) => (
                <li key={travel.id} className="travel-item">
                    <img src={travel.image} alt={travel.destination} className="travel-item_img" />
                    <div className="travel-content">
                        <h2 className="travel-item_destination">{travel.destination}</h2>
                        <p className="travel-item_description">{travel.description}</p>
                        <p className="travel-item_price"><strong>Price:</strong> {travel.totalCost}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default TravelList