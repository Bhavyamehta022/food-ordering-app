import { LOGO_URL } from "../utils/constant";
import {Link} from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const HeaderComponent = () => {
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
        <ul>Cart</ul>
      </div>
    </div>
  );
};

export default HeaderComponent;
