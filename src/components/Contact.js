// const Contact = () => {
//     return (
//         <div>
//             <h1>Contact Us!</h1>
//         </div>
//     )
// }
import {useState} from "react";
  const newProgress = (
    <div className="bar">      
      <progress className="slideBar" value="50" max="100"/>
    </div>
  )
  
const Contact = () => {
  const [list, setList] = useState([]);
  const addList = () => {
    setList([...list,newProgress]);
  };


  return (
    <div>
      <button
        onClick={() => {
          addList();
        }}
      >
        Add
      </button>
      {list.map((item,index) => (
        <li key={index}>{item}</li>
      ))}
      
    </div>
  );
};

export default Contact;



