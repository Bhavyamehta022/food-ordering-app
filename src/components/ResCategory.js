import { ItemList } from "./ItemList";
import { useState } from "react";
export const ResCategory = (data) => {
  const [showItem, setShowItem] = useState(false);
  const [height,setHeight] = useState("30px");
  const handleClick = () => {
    setHeight(`${showItem ? "30px" : "160px"}`)
    setShowItem(!showItem);
  };
  return (
    <div className="categoryParent" style = {{height: height}}>
      <div className="categoryChild">
        <span className="title">
          {data?.data?.title}({data?.data?.itemCards.length})
        </span>
        <span className="arrow" onClick={handleClick}>
          ⬇
        </span>
      </div>
      <div className="AccBody">
        {showItem && <ItemList data={data.data.itemCards} />}
      </div>
    </div>
  );
};
