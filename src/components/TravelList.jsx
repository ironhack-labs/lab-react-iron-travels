import { useState } from "react";
import travelPlansData from "../assets/travel-plans.json";

function TravelList() {
    const [vacations, setVacation] = useState(travelPlansData);
    const deleteVaccation = (vacationId) =>{
        const filteredVacations = vacations.filter(vacation => {
            return vacation.id !== vacationId;
        });
        setVacation(filteredVacations);
    }
    return (
        <div className="container">
            {
                vacations.map(vacation =>
                    <div key={vacation.id} className="vacationContainer">
                        <div className="imageContainer">
                            <img src={vacation.image} alt="vacation image"></img>
                        </div>
                        <div className="detailsContainer">
                            <h3 className="title">{vacation.destination } ({vacation.days} days)</h3>
                            <p className="description">{vacation.description}</p>
                            <p><span>Price:</span> {vacation.totalCost} €</p>
                            <div className="labels">
                                { vacation.totalCost > 1500  && <div className="premium">Premium</div> }
                                { vacation.allInclusive && <div className="allInclusive">All Inclusive</div> }
                                { vacation.totalCost < 350  && <div className="greatDeals">Great Deal</div> }
                            </div>
                            <button onClick={()=>deleteVaccation(vacation.id)} type="button" className="btn">Delete</button>

                        </div>
                    </div>
                )
            }
        </div>
        
    );
}

export default TravelList;
