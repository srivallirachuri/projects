import React from "react";

const Snake = ({ snakeDots }) => {
  return (
    <>
      {snakeDots.map((dot, i) => (
        <div
          className="snake-dot"
          key={i}
          style={{
            left: `${dot[0] * 20}px`,
            top: `${dot[1] * 20}px`,
          }}
        />
      ))}
    </>
  );
};

export default Snake;
