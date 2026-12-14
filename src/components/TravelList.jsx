import { useState } from 'react';
import travelPlansData from "../assets/travel-plans.json";

function TravelList() {
    const [list, setList] = useState(travelPlansData);

    const deleteTravelCard = (idToDelete) => {
     const remainingCards = list.filter(
      (card) => card.id !== idToDelete
  );
  setList(remainingCards);
};

    return (
        <div className="TravelList">
            {list.map((travelCard) => (
                <div className="TravelCard" key={travelCard.id}>
                    <img
                        className="CardImage"
                        src={travelCard.image}
                        alt={travelCard.destination}
                    />
                    <div>
                        <h2>{travelCard.destination} ({travelCard.days} Days)</h2>
                        <p className="description">{travelCard.description}</p>
                        <p><span>Price</span>: {travelCard.totalCost}€</p>
                        <div className="labels">
                            {travelCard.totalCost <= 350 && <div className="greatDeal">Great Deal</div>}
                            {travelCard.totalCost >= 1500 && <div className="Premium">Premium</div>}
                            {travelCard.allInclusive && <div className="Inclusive">All Inclusive</div>}
                        </div>
                        <button
                            className="deleteButton"
                            onClick={() => deleteTravelCard(travelCard.id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default TravelList;


// destination, days, description, totalcost and image