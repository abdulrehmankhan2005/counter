import { useState } from "react";

import React from "react";

const Counter = ({ counter, setCounter }) => {
  const increment = () => {
    setCounter(counter + 1);
  };

  const decrement = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  return (
    <div className="flex items-center justify-between w-full mt-4 space-x-4">
      {counter > 0 && (
        <button
          onClick={decrement}
          className="text-7xl bg-transparent border border-gray-400 p-2 rounded-full hover:bg-gray-400 absolute left-4"
        >
          -
        </button>
      )}

      <span className="text-[300px] mx-auto">{counter}</span>

      <button
        onClick={increment}
        className="text-7xl bg-transparent border border-gray-400 p-2 rounded-full hover:bg-gray-400 absolute right-4"
      >
        +
      </button>
    </div>
  );
};

export default Counter;
