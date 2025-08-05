import React, { useEffect, useState } from "react";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
      <GrowingButton />
    </div>
  );
}

const GrowingButton = () => {
  const minSize = 100;
  const maxSize = 200;
  const step = 1;
  const interval = 10;

  const [size, setSize] = useState(minSize);
  const [isGrowing, setIsGrowing] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setSize((prevSize) => {
        if (isGrowing) {
          return prevSize + step <= maxSize ? prevSize + step : maxSize;
        } else {
          return prevSize - step >= minSize ? prevSize - step : minSize;
        }
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isGrowing]);

  const toggleSizeDirection = () => {
    setIsGrowing((prev) => !prev);
  };

  return (
    <button
      onClick={toggleSizeDirection}
      style={{
        width: size,
        height: size,
        backgroundColor: "black",
        color: "white",
        fontSize: 16,
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
      }}
    >
      {isGrowing ? "Küçült" : "Büyüt"}
    </button>
  );
};

export default App;
