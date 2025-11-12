import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { MENU_URL } from "../utils/constant";
import { useParams } from "react-router-dom";
import { mockMenuData } from "../utils/mockMenu";
import { ResCategory } from "./ResCategory";
const Menu = () => {
  const [resMenu, setResMenu] = useState(null);
  const { resId } = useParams();
  useEffect(() => {
    fetchApi();
  }, []);
  const fetchApi = async () => {
    const data = mockMenuData;

    const restaurant = data.restaurants.find(
      (r) => r.data.cards[2].card.card.info.id === resId
    );

    setResMenu(restaurant);
  };
  if (resMenu === null) {
    return <Shimmer />;
  }
  const { name, costForTwoMessage, avgRating, cuisines } =
    resMenu?.data?.cards[2]?.card?.card?.info || {};
  const dishDetails =
    resMenu?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[3]?.card
      ?.card?.itemCards;
  const categories =
    resMenu?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
  return (
    <div className="menuContainer">
      <div className="resHeader">
        <h1>{name}</h1>
        <p>
          {costForTwoMessage} - {avgRating + " Star"}
        </p>
      </div>
      {categories.map((category) => {
        return <ResCategory key={category?.card?.card} data={category?.card?.card} />;
      })}
    </div>
  );
};
export default Menu;
