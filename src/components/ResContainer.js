import {CDN_URL} from "../utils/constant";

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
  console.log(resData?.info);
  return (
    <div className="restCard">
      <img className="restImage" src={CDN_URL + cloudinaryImageId} />
      <h3>{name}</h3>
      <h4>{cuisines.join(",")}</h4>
      <h4>{avgRating + " Star"} - {totalRatingsString}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

export default RestCard;
