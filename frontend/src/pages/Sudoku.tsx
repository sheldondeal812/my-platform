import {useNavigate} from "react-router";
import {useState} from "react";
import {} from "../cssFiles/Sudoku.css";
import {getConflictIndices, Inputs, Board, AnimatedButton, NotesToggle} from "../components/SudokuComponents";


// const initialBoard: (number | null)[] = Array(81).fill(null);

const initialBoard: (number | null)[] = [
  5, 3, null, null, 7, null, null, null, null,
  6, null, null, 1, 9, 5, null, null, null,
  null, 9, 8, null, null, null, null, 6, null,
  8, null, null, null, 6, null, null, null, 3,
  4, null, null, 8, null, 3, null, null, 1,
  7, null, null, null, 2, null, null, null, 6,
  null, 6, null, null, null, null, 2, 8, null,
  null, null, null, 4, 1, 9, null, null, 5,
  null, null, null, null, 8, null, null, 7, 9,
];

const initialNotes: number[][] = Array.from({length: 81}, () => []);

function Sudoku(){

    const [selectedNumber, setSelectedNumber] = useState<number | null>(null)
    const [board, setBoard] = useState<(number | null)[]>(initialBoard);
    const [notes, setNotes] = useState<number[][]>(initialNotes);
    const [isNotesMode, setIsNotesMode] = useState(false);

    const navigate = useNavigate();


    const conflicts = getConflictIndices(board);

    function handleCellClick(index: number){
        if(initialBoard[index] !== null) return;
        if(selectedNumber === null) return;

        if(isNotesMode){
            if(board[index] !== null) return

            setNotes((prev) => {
                const next = prev.map((cellNotes) => [...cellNotes]);
                const current = next[index];

                if(current.includes(selectedNumber)){
                    next[index] = current.filter((n) => n !== selectedNumber);
                } else {
                    next[index] = [...current, selectedNumber].sort((a, b) => a-b);
                }

                return next;
            });
            return;
        }

        setBoard((prev) => {
            const next = [...prev];
            next[index] = next[index] === selectedNumber ? null : selectedNumber;
            return next;
        });

        setNotes((prev) => {
            const next = [...prev];
            next[index] = [];
            return next;
        })
    }

    function saveGame(){
        const data = {board, notes };
        localStorage.setItem("sudoku-save", JSON.stringify(data));
    }

    function loadGame(){
        const saved = localStorage.getItem("sudoku-save");
        if(!saved) return;

        const data = JSON.parse(saved);
        setBoard(data.board);
        setNotes(data.notes);
    }

    return(
        <div>
            <p> 
                Saved number: {selectedNumber ?? 'None'} | Mode:{" "}
                {isNotesMode ? "Notes" : "Normal"}
            </p>
            <div className="threeColumnGrid">
                <div className="leftColumn">
                    <NotesToggle
                        isNotesMode = {isNotesMode}
                        onToggle = {() => setIsNotesMode((prev) => !prev)}
                    />
                    <Inputs
                        selectedNumber={selectedNumber}
                        onSelect={setSelectedNumber}
                    />
                </div>
                
                <Board 
                    board={board} 
                    initialBoard={initialBoard} 
                    notes={notes}
                    conflicts={conflicts} 
                    onCellClick={handleCellClick} 
                    selectedNumber = {selectedNumber}
                />
                <div>
                    <div> Column 3 </div>
                    <AnimatedButton  className="glowButton" onClick={() => navigate("/")}> Home </AnimatedButton>
                    <AnimatedButton className="glowButton" onClick={saveGame}>Save Game</AnimatedButton>
                    <AnimatedButton className="glowButton" onClick={loadGame}>Load Game</AnimatedButton>
                </div>
            </div>
        </div>
    );
}

export default Sudoku