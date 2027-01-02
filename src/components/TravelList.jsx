import travelPlansData from "../assets/travel-plans.json";
import TravelItem from "./TravelItem";
import { useState } from "react";
export default function TravelList() {
  const [travelData, setTravelData] = useState(travelPlansData);

  const deleteItem = (travelid) => {
    
    const filteredItems = travelData.filter((travelitem) => {
      return travelitem.id !== travelid;
    });
    console.log(filteredItems);
    setTravelData(filteredItems);
  };
  return (
    <>
      {travelData.map((element) => (
        <TravelItem key={element.id} travelitem={element} deletefnc = {deleteItem}/>
      ))}

    </>
  );
  // <TravelItem travelitem={travelData[0]} />
}
