import React, { useEffect, useState } from "react";
import "./styles.css";

export const RandomColor = () => {
  const [type, setType] = useState("hex");
  const [color, setColor] = useState("#000000");

  useEffect(() => {
    if (type === "hex") {
      handleCreateRandomHexColor();
    } else {
      handleCreateRandomRgbColor();
    }
  }, [type]);

  function handleCreateRandomHexColor() {
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      hexColor += hex[Math.floor(Math.random() * 15)];
      setColor(hexColor);
    }
  }
  function handleCreateRandomRgbColor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let rgbColor = `rgb(${red} , ${green} , ${blue})`;
    setColor(rgbColor);
  }

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: color,
      }}
    >
      <button onClick={() => setType("hex")}>Create HEX Color</button>
      <button onClick={() => setType("rgb")}>Create RGB Color</button>
      <button
        onClick={
          type === "hex"
            ? handleCreateRandomHexColor
            : handleCreateRandomRgbColor
        }
      >
        Generate Random Color
      </button>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        {type === "hex" ? (
          <>
            <h1>HEX Color</h1> <h3>{color}</h3>
          </>
        ) : (
          <>
            <h1>RGB Color</h1>
            <h3>{color}</h3>
          </>
        )}
      </div>
    </div>
  );
};
