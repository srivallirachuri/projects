import React from "react";

const Food = ({ dot }) => {
  return (
    <div
      className="food-dot"
      style={{
        left: `${dot[0] * 20}px`,
        top: `${dot[1] * 20}px`,
      }}
    />
  );
};

export default Food;
