import React, { useState, useEffect } from "react";
import axios from "axios";
const Counter = () => {
  const [state, Setstate] = useState(0);
  const [api, Setapi] = useState([]);
  const HandleIncrement = () => {
    Setstate((e) => e + 1);
    
  };
  const HandleDecrement = () => {
    Setstate((e) => e - 1);
  };
  useEffect(() => {
    const api = async () => {
      const data1 = await axios.get(
        `https://jsonplaceholder.typicode.com/photos?_start=0&_limit=${state}`
      );
      console.log(data1);
      Setapi(data1.data);
      console.log(data1.data);
    };
    api();
  }, [state]);
  return (
    <div>
      {state}
      <button onClick={HandleIncrement}>+</button>
      <button onClick={HandleDecrement}>-</button>
      {api.map((item) => {
        return (
          <div>
            {item.id}
            {item.title}
          </div>
        );
      })}
    </div>
  );
};

export default Counter;
