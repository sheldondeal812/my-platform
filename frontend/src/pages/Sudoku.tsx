import {useNavigate} from "react-router";
import {useState} from "react";

const inputCells = Array.from({length: 9}, (_, index) => index + 1);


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

function getConflictIndices(board: (number | null)[]): Set<number> {
    const conflicts = new Set<number>();

    for (let i = 0; i < 81; i++){
        const val = board[i];
        if(val === null) continue;

        const row = Math.floor(i /9);
        const col = i % 9;
        const boxRow = Math.floor(row/3) * 3;
        const boxCol = Math.floor(col/3) * 3;

        for(let j=i+1; j<81; j++){
            if(board[j] !== val) continue;

            const r = Math.floor(j/9);
            const c = j%9;
            const sameBox = r>=boxRow && r < boxRow + 3 && c >= boxCol && c < boxCol + 3;

            if(r === row || c === col || sameBox){
                conflicts.add(i);
                conflicts.add(j);
            }
        }
    }
    return conflicts;
}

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

    return(
        <div>
            <p> 
                Saved number: {selectedNumber ?? 'None'} | Mode:{" "}
                {isNotesMode ? "Notes" : "Normal"}
            </p>
            <div style={styles.threeColumnGrid}>
                <div style={styles.leftColumn}>
                    <button 
                        onClick={() => setIsNotesMode((prev) => !prev)}
                        style={{
                            ...styles.modeButton,
                            backgroundColor: isNotesMode ? "#0f172a" : "#e2e8f0",
                            color: isNotesMode ? "#ffffff" : "#0f172a",
                        }}
                    >
                        {isNotesMode ? "Notes Mode: ON" : "Notes Mode: OFF"}
                    </button>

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
                />

                <div>
                    <div> Column 3 </div>
                    <button onClick={() => navigate("/")}> Home </button>
                </div>
            </div>
        </div>
    );
}

type InputsProps = {
  selectedNumber: number | null;
  onSelect: (num: number) => void;
};

function Inputs({ selectedNumber, onSelect }: InputsProps){
    return(
        <div style={styles.gridContainer}>
            {inputCells.map((cell) => {
                const isSelected = cell === selectedNumber;

                return (
                    <div
                        key={cell}
                        onClick={() => onSelect(cell)}
                        style={{
                        ...styles.gridItem,
                        backgroundColor: isSelected ? '#93c5fd' : '#e2e8f0',
                        cursor: 'pointer',
                        }}
                    >
                    {cell}
                    </div>
                );
            })}
        </div>
    )
}

type BoardProps = {
    board: (number | null)[];
    initialBoard: (number | null)[];
    notes: number[][];
    conflicts: Set<number>;
    onCellClick: (index: number) => void;
}

function Board({board, initialBoard, notes, conflicts, onCellClick}: BoardProps){
    return(
        <div style={styles.boardGrid}>
            {/* value is the number or null in the cell, index is 0-80 of each */}
            {board.map((value, index) => {
                const row = Math.floor(index/9);
                const col = index%9;
                const isFixed = initialBoard[index] !== null;
                const isConflict = conflicts.has(index);
                const cellNotes = notes[index];

                const borderRight = col === 2 || col === 5 ? "2px solid #334155" : "1px solid #cbd5e1";
                const borderBottom = row === 2 || row === 5 ? "2px solid #334155" : "1px solid #cbd5e1";

                let backgroundColor = "#ffffff";
                if(isConflict){
                    backgroundColor = "#fecaca";
                } else if (isFixed){
                    backgroundColor = "#f1f5f9"
                }
                return( 
                    <div
                        key={index}
                        onClick={() => onCellClick(index)}
                        style={{
                            ...styles.boardCell,
                            backgroundColor,
                            color: isConflict ? "#b91c1c" : isFixed ? "#0f172a" : "#2563eb",
                            cursor: isFixed ? "default" : "pointer",
                            borderRight: col === 8 ? "none" : borderRight,
                            borderBottom: row === 8 ? "none" : borderBottom,
                        }}
                    >
                        {value !== null ? (
                            value
                        ) : (
                            <div style={styles.notesGrid}>
                                {inputCells.map((n) => (
                                    <span key={n} style={styles.noteItem}>
                                        {cellNotes.includes(n) ? n : ""}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    )
}

const styles = {
    gridContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px',
        maxWidth: '100vw',
        alignSelf: "center",
    },
    gridItem: {
        aspectRatio: '.5 / .5',
        backgroundColor: '#e2e8f0',
        color: "#e00404",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        borderRadius: '3px',
    },
    boardGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(9, 1fr)",
        alignSelf: "center",
        border: "2px solid #334155",
        backgroundColor: "#ffffff",
    },
    boardCell: {
        aspectRatio: "1/1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "1.75rem",
        cursor: "pointer",
        userSelect: "none" as const,
    },
    threeColumnGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 2fr 1fr",
        gap: "16px",
        minHeight: "100vh",
    },
    notesGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        width: "100%",
        height: "100%",
        padding: "2px",
        boxSizing: "border-box" as const,
    },
    noteItem: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "0.65rem",
        fontWeight: "normal",
        color: "#475569",
        lineHeight: 1,
    },
    modeButton: {
        padding: "10px 12px",
        border: "none",
        borderRadius: "4px",
        fontWeight: "bold",
        cursor: "pointer",
    },
    leftColumn: {
        display: "flex", 
        flexDirection: "column" as const,
        gap: "12px",
        alignSelf: "center",
    }
}

export default Sudoku