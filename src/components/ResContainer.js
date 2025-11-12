import { CDN_URL } from "../utils/constant";
import UserContext from "./UserContext";
import { useContext } from "react";

const RestCard = (props) => {
  const { resData } = props;
  const {
    name,
    cuisines,
    avgRating,
    totalRatingsString,
    costForTwo,
    cloudinaryImageId,
  } = resData?.info;
  const data = useContext(UserContext);
  return (
    <div className="restCard">
      <img className="restImage" src={CDN_URL + cloudinaryImageId} />
      <h3>{name}</h3>
      <h4>{cuisines.join(",")}</h4>
      <h4>
        {avgRating + " Star"} - {totalRatingsString}
      </h4>
      <h4>{costForTwo}</h4>
      <h4>{data.loggedInUser}</h4>
    </div>
  );
};

export const withPromotedLabel = (RestCard) => {
  return (props) => {
    return (
      <div className="promotedContainer">
        <label className="promoted">Promoted</label>
        <RestCard {...props} />
      </div>
    );
  };
};

export default RestCard;
