import { useState } from 'react';
function TravelPlanCard({plan, deleteFunction,addToFavorites}){
  
 let dealLabel = null

 let premiunLabel = null

 let allInclusiveLabel = null

     if(plan.totalCost <= 350){
        
          dealLabel = <label className = 'great-deal'>Great Deal</label>
        }

        if(plan.totalCost >=1500){
        
          premiunLabel = <label>Premiun</label>
        }

        if(plan.allInclusive){
            allInclusiveLabel = <label>All-inclusive</label>
        }
      
          return(

            

            <div key={plan.id} className ="travel-card">
                <img className = 'travel-image' src={plan.image} alt="" />

                <div className = 'card-info'>
                    <p className = 'destination'><strong>{plan.destination} ({plan.days} Days)</strong></p>
                    <p className = 'description'>{plan.description}</p>
                    <p className = 'price'><strong>Price: {plan.totalCost}  €</strong></p>
                <div className = 'label-container'>
                    {dealLabel}
                    {premiunLabel}
                    {allInclusiveLabel}
                </div>
                <div className = 'buttons-container'>
                    <button className = 'delete-btn' onClick ={()=> deleteFunction(plan.id)}>Delete</button>
                    <button className = 'favorite-btn' onClick={() => addToFavorites(plan.id)}>♡</button>  
                </div>              
                </div>
            </div>  
            

          )
}

export default TravelPlanCard