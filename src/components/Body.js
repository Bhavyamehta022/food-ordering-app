import RestCard, { withPromotedLabel } from "./ResContainer";
import { useState, useRef, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "./UserContext";

const Body = () => {
  const [listOfRes, setListOfRes] = useState([]);
  const [filteredRes, setFilteredRes] = useState([]);
  const SWIGGY_REST_API_PATH =
    "data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants";
  const [searchValue, setSearchValue] = useState("");

  const topRated = (resList) => {
    const filteredList = resList.filter((res) => res.info.avgRating > 4.5);
    setFilteredRes(filteredList);
  };

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9046136&lng=77.614948&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    const restaurants = eval("json?." + SWIGGY_REST_API_PATH) || [];
    setListOfRes(restaurants);
    setFilteredRes(restaurants);
  };
  useEffect(() => {
    fetchData();
  }, []);
  console.log(listOfRes);

  const onlineStatus = useOnlineStatus();
  const PromotedRestCard = withPromotedLabel(RestCard);
  const { loggedInUser, setUserInfo } = useContext(UserContext);
  if (onlineStatus === false) {
    return <h1>Looks like you don't have a connection!</h1>;
  }
  if (listOfRes.length === 0) {
    return <Shimmer />;
  }
  return (
    <div className="body">
      <div className="search">
        <input
          type="text"
          className="search-box"
          id="searchBox"
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
        />
        <button
          className="search-btn"
          onClick={() => {
            const filteredList = listOfRes.filter((res) =>
              res.info.name.toLowerCase().includes(searchValue.toLowerCase())
            );
            setFilteredRes(filteredList);
          }}
        >
          Search
        </button>
      </div>
      <div className="topRated">
        <button className="topRatedBtn" onClick={() => topRated(listOfRes)}>
          Top Rated Restaurants
        </button>
      </div>
      <div>
        <label>User Name: </label>
        <input
          value={loggedInUser}
          onChange={(e) => {
            setUserInfo(e.target.value);
          }}
        ></input>
      </div>
      <div className="restContainer">
        {filteredRes.map((res) => (
          <Link key={res.info.id} to={"/menu/" + res.info.id}>
            {" "}
            {/** Parent should have key property*/}
            {parseFloat(res.info.avgRating) > 4.3 ? (
              <RestCard resData={res} />
            ) : (
              <PromotedRestCard resData={res} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
