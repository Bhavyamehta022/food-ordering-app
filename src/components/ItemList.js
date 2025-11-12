import {useDispatch} from "react-redux";
import {addItem} from "../utils/cartSlice";
export const ItemList = (items) => {
  const dispatch=useDispatch();
  const handleAddClick=((item)=>{
    dispatch(addItem(item));
  })
  return (
    <div>
      {items.data.map((item) => (
        <div key={item.card.info.id} className="item">
          <div className="left">
            <div>{item.card.info.name} - </div>
            <div className="price">{item.card.info.price / 100 + "/-"}</div>
          </div>
          <button className="add" onClick={()=>handleAddClick(item.card.info.name)}>Add + </button>
        </div>
      ))}
    </div>
  );
};
