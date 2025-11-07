import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { MENU_URL } from "../utils/constant";
import { useParams } from "react-router-dom";
const Menu = () => {
  const [resMenu, setResMenu] = useState(null);
  const { resId } = useParams();
  console.log(MENU_URL + resId + "&catalog_qa=undefined&submitAction=ENTER");
  useEffect(() => {
    fetchApi();
  }, []);
  const fetchApi = async () => {
    const data = await fetch(MENU_URL + resId +"&catalog_qa=undefined&query=Noodles&submitAction=ENTER");
    const json = await data.json();
    setResMenu(json);
  };
  if (resMenu === null) {
    return <Shimmer />;
  }
  const { name, costForTwoMessage, avgRating, cuisines } =
    resMenu?.data?.cards[2]?.card?.card?.info || {};
  const dishDetails =
    resMenu?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[3]?.card
      ?.card?.itemCards;
  return (
    <div className="menuContainer">
      <div className="resHeader">
        <h1>{name}</h1>
        <p>
          {costForTwoMessage} - {avgRating + " Star"}
        </p>
        <p>{cuisines.join(", ")}</p>
      </div>

      <h2>Menu</h2>
      <ul>
        {dishDetails.map((dish) => (
          <li key={dish?.card?.info?.id}>
            {dish?.card?.info?.name} - {dish?.card?.info?.price / 100 + "/-"}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Menu;
