import {useState} from 'react'
import travelPlansData from "../assets/travel-plans.json";

const colors = ["purple", "blue", "green", "yellow", "orange", "red"]

function TravelList() {
  const [travelPlans, setTravelPlans] = useState(travelPlansData);
  const [favorites, setFavorites] = useState([]);

  const [clicks, setClicks] = useState({});

  const deleteTravel = (planId) => {
    const filteredTravelPlans = travelPlans.filter((item) => {
      return item.id !== planId;
    });
    setTravelPlans(filteredTravelPlans);
  };

  const addFavorite = (plan) => {
    setClicks((prev) => ({ ...prev, [plan.id]: (prev[plan.id] || 0) + 1 }));
    // Add the plan only if it isn't already in the favorites list
    setFavorites((prev) =>
      prev.some((fav) => fav.id === plan.id) ? prev : [...prev, plan]
    );
  };

  const getButtonColor = (planId) => {
    const count = clicks[planId];
    return count ? colors[(count - 1) % colors.length] : undefined;
  };

  return (
    <div className="TravelPage">
      <div className="TravelList">
        {travelPlans.map((plan) => (
          <div key={plan.id} className="travel-card">
            <img src={plan.image} alt={plan.destination} />

            <div className="travel-details">
              <h2>
                {plan.destination} ({plan.days} Days)
              </h2>
              <p className="description">{plan.description}</p>
              <p>
                <strong>Price:</strong> {plan.totalCost} €
              </p>

              <div className="labels">
                {plan.totalCost <= 350 && (
                  <span className="label deal">Great Deal</span>
                )}
                {plan.totalCost >= 1500 && (
                  <span className="label premium">Premium</span>
                )}
                {plan.allInclusive && (
                  <span className="label inclusive">All-Inclusive</span>
                )}
              </div>

              <div className="card-buttons">
  <button
    className="delete-btn"
    onClick={() => deleteTravel(plan.id)}
  >
    Delete
  </button>
  <button
    className="fav-btn"
    style={{ backgroundColor: getButtonColor(plan.id) }}
    onClick={() => addFavorite(plan)}
  >
    ♡
  </button>
</div>
            </div>
          </div>
        ))}
      </div>

      <div className="Favorites">
        <h2>Favorites</h2>
        {favorites.map((plan) => (
          <div key={plan.id} className="favorite-card">
            <img src={plan.image} alt={plan.destination} />
            <div>
              <h3>
                {plan.destination} ({plan.days} Days)
              </h3>
              <p>
                <strong>Price:</strong> {plan.totalCost} €
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TravelList;