import React, { useState } from 'react';
import Square from "./Square"

const Board = () => {
    const [state, setState] = useState(Array(9).fill(null)); 
    const [isXTurn, setIsXTurn] = useState(true);
    const [playerX, setPlayerX] = useState("");
    const [playerO, setPlayerO] = useState("");
    const [namesSet, setNamesSet] = useState(false);

    const checkWinner = () => {
        const winnerLogic= [ 
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];
        for (let logic of winnerLogic) {
            const [a,b,c] = logic;
            if (state[a] !== null && state[a] === state[b] && state[a] === state[c]) {
                return state[a];
            }
        }
        return false;
    };

    const isWinner = checkWinner();
    const isDraw = !isWinner && !state.includes(null);

    const handleClick = (index) => {
        if(state[index] !== null || isWinner) return;

        const copyState = [...state]; 
        copyState[index] = isXTurn ? 'X' : "O";
        setState(copyState);
        setIsXTurn(!isXTurn);
    };

    const handleReset = () => {
        setState(Array(9).fill(null));
        setIsXTurn(true);
    };

    const startGame = () => {
        if (playerX.trim() && playerO.trim()) {
            setNamesSet(true);
        } else {
            alert("Please enter both player names!");
        }
    };

    return (
        <div className='board-container'>
            {!namesSet ? (
                <>
                    <h2>Enter Player Names</h2>
                    <input 
                        type="text" 
                        placeholder="Player X Name" 
                        value={playerX} 
                        onChange={(e) => setPlayerX(e.target.value)} 
                    />
                    <br />
                    <input 
                        type="text" 
                        placeholder="Player O Name" 
                        value={playerO} 
                        onChange={(e) => setPlayerO(e.target.value)} 
                    />
                    <br />
                    <button onClick={startGame}>Start Game</button>
                </>
            ) : (
                <>
                    {isWinner ? (
                        <>
                            <h2>
                                {isWinner === "X" ? playerX : playerO} won the game!
                            </h2>
                            <button onClick={handleReset}>Play Again</button>
                        </>
                    ) : isDraw ? (
                        <>
                            <h2>It's a Draw!</h2>
                            <button onClick={handleReset}>Play Again</button>
                        </>
                    ) : (
                        <>
                            <h4>
                                {isXTurn ? playerX : playerO}, it's your turn!
                            </h4>
                            <div className="board-row">
                                <Square onClick={() => handleClick(0)} value={state[0]}/>
                                <Square onClick={() => handleClick(1)} value={state[1]}/>
                                <Square onClick={() => handleClick(2)} value={state[2]}/>
                            </div>
                            <div className="board-row">
                                <Square onClick={() => handleClick(3)} value={state[3]}/>
                                <Square onClick={() => handleClick(4)} value={state[4]}/>
                                <Square onClick={() => handleClick(5)} value={state[5]}/>
                            </div>
                            <div className="board-row">
                                <Square onClick={() => handleClick(6)} value={state[6]}/>
                                <Square onClick={() => handleClick(7)} value={state[7]}/>
                                <Square onClick={() => handleClick(8)} value={state[8]}/>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
};

export default Board;
