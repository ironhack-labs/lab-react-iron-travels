import CityImage from "./CityImage";
import Description from "./Description";
import Price from "./Price";
import Title from "./Title";
import Days from "./Days";
import TravelList from "./TravelList";

export default function TravelItem({ travelitem, deletefnc }) {
  return (
    <div className="infobox">
      <div className="imgbox">
        <CityImage image={travelitem.image}></CityImage>
      </div>
      <div className="body">
        <Title title={travelitem.destination}></Title>{" "}
        <Days days={travelitem.days}></Days>
        <Description description={travelitem.description}> </Description>
        <Price price={travelitem.totalCost}> </Price>
      
<div>
      {travelitem.totalCost <= 350 && <label className = "greatdeal"> Great Deal </label> }
      {travelitem.totalCost >=1500 && <label className=" premium" > Premium </label>}
      {travelitem.allInclusive == true && <label className=" allinclusive "> All-Inclusive</label>}

      </div>
      <button  onClick={() => deletefnc(travelitem.id)}
        className="btn-delete"> Delete </button>
       
      </div>
       
    </div>
  );
}
