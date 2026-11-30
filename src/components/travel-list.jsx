import {useState} from 'react'
import travelsPlanDate from "../assets/travel-plans.json"
import TravelPlanCard from "./travel-plan-card";
import './travel-list.css';

function TravelList() {

    const [favorites, setFavorites] = useState([]);

    const [data,setData] = useState(travelsPlanDate)

    const addToFavorites = (idData)=>{
        
        const isAlreadyInFavorite = favorites.some((el)=>{return el.id === idData})

        if(!isAlreadyInFavorite){
           
            const favoriteTravel = data.find((el)=>{ return el.id === idData})
    
                setFavorites([...favorites,favoriteTravel]) }

        const remainingTravels = data.filter((el) => el.id !== idData);
            
                setData(remainingTravels)
        }

    const deleteFunction = (dataId)=>{

    const filteredData = data.filter((obj)=>{ return dataId !== obj.id})

    setData(filteredData)
 }
        

    return (
<>
    <div className = 'main-container'>
        
        <div className = 'travels-container'>
        {data.map((el)=>(
        
            <TravelPlanCard 
            plan = {el} 
            deleteFunction= {deleteFunction}
            addToFavorites = {addToFavorites}
            key={el.id}/>   
        )
        )}
    </div> 

        
    <div className = 'favorites-container'>
        <h2>Favorites</h2>
            {favorites.map((el)=>(
                <div className = 'favorite-card' key = {el.id}>
                    <img className = 'favorite-image' src={el.image} alt="" />
                    <p>{el.destination} {el.days} Days</p>
                    <p><strong>{el.totalCost}  €</strong></p>
                </div>
            ))}
        </div>  
    </div>
    </>
    )

}

export default TravelList