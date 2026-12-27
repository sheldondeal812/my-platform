import {} from "../cssFiles/Sudoku.css";
import {motion} from "motion/react";
import type { ReactNode, MouseEventHandler } from "react";

const inputCells = Array.from({length: 9}, (_, index) => index + 1);

// eslint-disable-next-line react-refresh/only-export-components
export function getConflictIndices(board: (number | null)[]): Set<number> {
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

type InputsProps = {
  selectedNumber: number | null;
  onSelect: (num: number) => void;
};

export function Inputs({ selectedNumber, onSelect}: InputsProps){
    return(
        <div className="gridContainer">
            {inputCells.map((cell) => {
                const isSelected = cell === selectedNumber;

                return (
                    <div
                        key={cell}
                        onClick={() => onSelect(cell)}
                        className="gridItem"
                        style={{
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
    selectedNumber: (number | null);
}

export function Board({board, initialBoard, notes, conflicts, onCellClick, selectedNumber}: BoardProps){
    return(
        <div className="boardGrid">
            {/* value is the number or null in the cell, index is 0-80 of each */}
            {board.map((value, index) => {
                const matchSelected = selectedNumber !== null && value === selectedNumber;
                const row = Math.floor(index/9);
                const col = index%9;
                const isFixed = initialBoard[index] !== null;
                const isConflict = conflicts.has(index);
                const cellNotes = notes[index];

                const borderRight = col === 2 || col === 5 ? "2px solid #334155" : "1px solid #cbd5e1";
                const borderBottom = row === 2 || row === 5 ? "2px solid #334155" : "1px solid #cbd5e1";

                let backgroundColor = matchSelected ? "rgb(118, 179, 199)" : "#ffffff";
                if(isConflict){
                    backgroundColor = "#fecaca";
                } else if (isFixed){
                    backgroundColor = matchSelected ? "rgb(118, 179, 199)" : "#f1f5f9"
                }
                return( 
                    <div
                        key={index}
                        onClick={() => onCellClick(index)}
                        className="boardCell"
                        style={{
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
                            <div className="notesGrid">
                                {inputCells.map((n) => (
                                    <span key={n} className="noteItem">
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

type NotesToggleProps = {
    isNotesMode: boolean;
    onToggle: () => void;
};

export function NotesToggle({
    isNotesMode,
    onToggle,
}: NotesToggleProps){
    return(
        <button 
            onClick={onToggle}
            className="modeButton"
            style={{
                backgroundColor: isNotesMode ? "#0f172a" : "#e2e8f0",
                color: isNotesMode ? "#ffffff" : "#0f172a",
            }}
        >
            {isNotesMode ? "Notes Mode: ON" : "Notes Mode: OFF"}
        </button>
    );
}

type AnimatedButtonProps = {
    children: ReactNode;
    className: string;
    stiffness?: number;
    damping?: number;
    onClick?: MouseEventHandler<HTMLButtonElement>;
};

export function AnimatedButton({
    children,
    className,
    stiffness = 300,
    damping = 15,
    onClick,
}: AnimatedButtonProps){
    return(
        <motion.button 
            whileHover={{scale: 1.05, y: -2}}
            whileTap={{scale: .95, y: 2}}
            transition={{type: "spring", stiffness, damping}}
            className={className}
            onClick={onClick}
            >
                {children}
            </motion.button>
    )
}