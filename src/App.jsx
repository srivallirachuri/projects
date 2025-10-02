import React, { useState, useEffect } from "react";
import Snake from "./Snake";
import Food from "./Food";

const boardSize = 20; // 20x20 grid

const App = () => {
  const [snakeDots, setSnakeDots] = useState([[0, 0]]);
  const [food, setFood] = useState([5, 5]);
  const [direction, setDirection] = useState("RIGHT");
  const [speed, setSpeed] = useState(200);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.keyCode) {
        case 37:
          setDirection("LEFT");
          break;
        case 38:
          setDirection("UP");
          break;
        case 39:
          setDirection("RIGHT");
          break;
        case 40:
          setDirection("DOWN");
          break;
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const moveSnake = () => {
      let newSnake = [...snakeDots];
      let head = [...newSnake[newSnake.length - 1]];

      switch (direction) {
        case "RIGHT":
          head[0] += 1;
          break;
        case "LEFT":
          head[0] -= 1;
          break;
        case "DOWN":
          head[1] += 1;
          break;
        case "UP":
          head[1] -= 1;
          break;
      }

      newSnake.push(head);
      if (head[0] === food[0] && head[1] === food[1]) {
        setFood([
          Math.floor(Math.random() * boardSize),
          Math.floor(Math.random() * boardSize),
        ]);
        setScore(score + 1); // Increase score
      } else {
        newSnake.shift(); // remove tail
      }

      // Check collisions
      if (
        head[0] < 0 ||
        head[1] < 0 ||
        head[0] >= boardSize ||
        head[1] >= boardSize ||
        newSnake
          .slice(0, -1)
          .some((dot) => dot[0] === head[0] && dot[1] === head[1])
      ) {
        setGameOver(true);
        return;
      }

      setSnakeDots(newSnake);
    };

    if (!gameOver) {
      const timer = setInterval(moveSnake, speed);
      return () => clearInterval(timer);
    }
  }, [snakeDots, direction, food, gameOver, speed, score]);

  const restartGame = () => {
    setSnakeDots([[0, 0]]);
    setFood([5, 5]);
    setDirection("RIGHT");
    setGameOver(false);
    setScore(0);
  };

  return (
    <div className="game-container">
      <h1>Snake Game</h1>
      <h2>Score: {score}</h2>
      <div className="board">
        <Snake snakeDots={snakeDots} />
        <Food dot={food} />
      </div>
      {gameOver && (
        <div className="game-over">
          <h2>Game Over</h2>
          <p>Your Score: {score}</p>
          <button onClick={restartGame}>Restart</button>
        </div>
      )}
    </div>
  );
};

export default App;
