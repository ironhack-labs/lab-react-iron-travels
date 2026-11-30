import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";

import "./TravelList.css"

function TravelList() {
    
    const [travels, setTravels] = useState(travelPlansData)

    const handleDelete = (id) => {
        setTravels(travels.filter((travel) => travel.id !== id))
    }
    
    return (
        <ul className="travels">

        {travels.map((travel) => (

            <li key={travel.id} className="travel-item">
                <button className="btn-remove" onClick={() => handleDelete(travel.id)}>🗑️</button>
                <img src={travel.image} alt={travel.destination} className="travel-item_img" />
                <div className="travel-content">
                    <h2 className="travel-item_destination">{travel.destination}</h2>
                    <p className="travel-item_description">{travel.description}</p>
                    <p className="travel-item_price"><strong>Price:</strong> {travel.totalCost}</p>
                    {travel.totalCost <= 350 && <span className="travel-item_label great-deal">Great Deal</span>} 
                    {travel.totalCost >= 1500 && <span className="travel-item_label premium">Premium</span>} 
                    {travel.allInclusive && <span className="travel-item_label all-inclusive">All Inclusive</span>} 
                </div>
            </li>

        ))}

        </ul>
    )
}

export default TravelList