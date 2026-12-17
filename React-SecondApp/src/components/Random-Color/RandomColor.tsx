import { useState } from "react";

const RandomColor = () => {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  function randomColorUtility(length: number) {
    return Math.floor(Math.random() * length);
  }

  function handleHEXColor() {
    console.log("this is hex");
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      hexColor += hex[randomColorUtility(hex.length)];
    }

    setColor(hexColor);
  }

  function handleRGBColor() {
    console.log("this is rgb");
    let r = randomColorUtility(256);
    let g = randomColorUtility(256);
    let b = randomColorUtility(256);

    setColor(`rgb(${r}, ${g}, ${b}`);
  }

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: color, 
      }}
    >
      <button onClick={() => setTypeOfColor("rgb")}>Create RGB color</button>
      <button onClick={() => setTypeOfColor("hex")}>Create HEX color</button>
      <button
        onClick={() =>
          typeOfColor === "hex" ? handleHEXColor() : handleRGBColor()
        }
      >
        Generate Random Color
      </button>
    </div>
  );
};

export default RandomColor;
