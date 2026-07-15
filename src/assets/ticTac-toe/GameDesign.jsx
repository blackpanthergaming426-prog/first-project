import { useState } from "react";


export  function GameDesign() {
 const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);

  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  function checkWinner(currentBoard) {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }
    return null;
  }

  const winner = checkWinner(board);

  function handleClick(index) {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  }

  function resetGame() {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  }

  return (
    <div className="container py-5">
      <div className="text-center">

        <h1 className="mb-4">🎮 Tic Tac Toe</h1>

        <h3 className="mb-4">
          {winner
            ? `🏆 Winner: ${winner}`
            : `Turn: ${isXTurn ? "X" : "O"}`}
        </h3>

        <div
          className="mx-auto"
          style={{
            width: "320px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
          }}
        >
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className="btn btn-light border border-dark"
              style={{
                height: "100px",
                fontSize: "2rem",
                fontWeight: "bold",
              }}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          className="btn btn-primary mt-4"
          onClick={resetGame}
        >
          New Game
        </button>
      </div>
    </div>
  )
}


