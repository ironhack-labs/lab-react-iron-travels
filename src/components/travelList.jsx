import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";

function TravelList
()
{
	const [travels, showTravels] = useState(travelPlansData);

	function clickAndDelete
	(id) 
	{ 		
		showTravels(travels.filter(travel => (id !== travel.id))); 
	}

	return (
		
		<ul className="travels"> 
			{travels.map(travel => 
				<li className="travelCard" key={travel.id}>
					<img className="travelImages" src={travel.image} alt={`An image of ${travel.destination}`} />
				
				<div className="travelInfo">
				<section className="destination">
					<h3>{travel.destination} ({travel.days} Days)</h3>
					<p>{travel.description}</p>
					<p><b>Price:</b> {travel.totalCost} €</p>
				</section>

				<section className="travelLabels">
					{travel.totalCost <= 350 && <span className="greatDeal">Great Deal</span>}
					{travel.totalCost >= 1500 && <span className="premium">Premium</span>}
					{travel.allInclusive && <span className="allInclusive">All Inclusive</span>}
				</section>

				<section className="deleteButton">
					<button className="button" onClick={() => clickAndDelete(travel.id)}>Delete</button>
				</section>
				</div>

				</li>
			)}
		</ul>
	);
}

export default TravelList
