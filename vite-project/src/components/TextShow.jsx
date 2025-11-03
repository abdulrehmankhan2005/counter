import { useState, useEffect } from "react";
import React from "react";
import Counter from "./Counter";
import ConfirmationPage from "./ConfirmationPage";

const TemporaryTextWithCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [counter, setCounter] = useState(0);
  const [showColors, setShowColors] = useState(false);
  const [bgColor, setBgColor] = useState("black");

  const colors = [
    "#19183B",
    "#3A6F43",
    "purple",
    "gray",
    "teal",
    "blue",
    "#00bcd4",
    "#4caf50",
  ]; // Array of colors

  useEffect(() => {
    setIsVisible(true);

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const resetCounter = () => {
    setCounter(0);
    setShowConfirmation(false);
  };

  const cancelReset = () => {
    setShowConfirmation(false);
  };

  const handleRefreshClick = () => {
    setShowConfirmation(true);
  };

  const handleColor = () => {
    setShowColors(true);
  };

  const changeBackgroundColor = (color) => {
    setBgColor(color);
  };

  const closeColorPalette = () => {
    setShowColors(false);
  };

  return (
    <div
      className="flex items-center justify-center h-screen w-full text-white relative"
      style={{ backgroundColor: bgColor }}
    >
      <div className="gap-2 absolute top-4 left-1/2 flex items-center">
        <button
          onClick={handleRefreshClick}
          className={`${
            isVisible
              ? "hidden"
              : " transform -translate-x-1/2 text-4xl text-white"
          }`}
        >
          🔄
        </button>
        <button
          onClick={handleColor}
          className={`${
            isVisible
              ? "hidden"
              : " transform -translate-x-1/2 text-4xl text-white"
          }`}
        >
          <img src="setting.png" alt="" className="w-10 h-10" />
        </button>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div
          className={`${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-x-10"
          } transition-all duration-1000 ease-out`}
        >
          <h1 className="text-4xl font-bold text-center mb-4">
            Welcome to Our Website!
          </h1>
        </div>

        {!isVisible && !showConfirmation && (
          <Counter counter={counter} setCounter={setCounter} />
        )}

        {showConfirmation && (
          <ConfirmationPage onConfirm={resetCounter} onCancel={cancelReset} />
        )}

        {/* Show color palette in a grid */}
        {showColors && (
          <div className="absolute top-24 left-1/2 transform -translate-x-1/2 grid grid-cols-4 gap-2 p-4 rounded-lg bg-gray-900 opacity-90">
            {colors.map((color) => (
              <button
                key={color}
                style={{ backgroundColor: color }}
                className="w-12 h-12 rounded-lg shadow-lg"
                onClick={() => changeBackgroundColor(color)}
              ></button>
            ))}
          </div>
        )}
      </div>

      {/* Cross Icon on the right side of the body */}
      {showColors && (
        <button
          className="absolute top-20 right-2 text-white text-2xl"
          onClick={closeColorPalette}
        >
          ❌
        </button>
      )}
    </div>
  );
};

export default TemporaryTextWithCounter;
