import { LOGO_URL } from "../utils/constant";
import {Link} from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "./UserContext";
import {useContext} from "react";
import {useSelector} from "react-redux";
const HeaderComponent = () => {
  const data = useContext(UserContext);
  const cartItems = useSelector((store)=>store.cart.items);
  console.log(cartItems);
  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>
      <div className="nav-items">
        <ul>Online: {useOnlineStatus() ? "✅" : "🔴"}</ul>
        <ul><Link to ="/">Home</Link></ul>
        <ul><Link to ="/about">About Us</Link></ul>
        <ul><Link to ="/contact">Contact</Link></ul>
        <ul><Link to ="/grocery">Grocery</Link></ul>
        <ul><Link to ="/cart">Cart({cartItems.length} items)</Link></ul>
        <ul>{data.loggedInUser}</ul>
      </div>
    </div>
  );
};

export default HeaderComponent;
