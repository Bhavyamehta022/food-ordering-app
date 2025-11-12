import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";

export const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handleClearCart = () => {
    console.log("befire",cartItems);
    dispatch(clearCart());
    console.log("clear",cartItems);
  };
  return (
    <div>
      <div className="cartContainer">
        <div className="cartHead">
          <h1>Cart</h1>
          <button onClick={handleClearCart}>Clear Cart</button>
        </div>
        <div className="cartItems">
          <ul>
            {cartItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
