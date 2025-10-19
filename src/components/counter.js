import React, { useState } from "react";
import "../App.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);
  const reset = () => setCount(0);

  return (
  <div className="counter-container">
      <div className={`count-display ${count > 10 ? "high-count" : ""}`}>
        {count}
      </div>
      <div className="button-container">
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
export default Counter;