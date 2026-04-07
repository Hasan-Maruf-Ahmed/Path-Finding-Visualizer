import { useState, type RefObject } from "react";
import { usePathFinding } from "../hooks/usePathFinding";
import { cn } from "../utils/cn";
import { MAX_COLS, MAX_ROWS } from "../utils/constants";
import { Tile } from "./Tile";
import { checkIfStartOrEndTile, createNewGrid } from "../utils/helpers";

export function Grid({ isVisualizationRunning } : { isVisualizationRunning: RefObject<boolean> }) {
    const { grid, setGrid } = usePathFinding();
    const [isMouseDown, setIsMouseDown] = useState(false);

    const handleMouseDown = (row: number, col: number) => {
        if (isVisualizationRunning.current || checkIfStartOrEndTile(row, col))
            return;
        setIsMouseDown(true);
        const newGrid = createNewGrid(grid, row, col);
        setGrid(newGrid);
    }

    const handleMouseUp = (row: number, col: number) => {
        if (isVisualizationRunning.current || checkIfStartOrEndTile(row, col))
            return;
        setIsMouseDown(false);
    }

    const handleMouseEnter = (row: number, col: number) => {
        if (isVisualizationRunning.current || checkIfStartOrEndTile(row, col) || !isMouseDown)
            return;
        if(isMouseDown){
            const newGrid = createNewGrid(grid, row, col);
            setGrid(newGrid);
        }
    }
    
    return (
        <div className={cn(
            "flex flex-col justify-center items-center mt-10",
            `lg:min-h-[${MAX_ROWS * 17}px] md:min-h-[${MAX_ROWS * 15}px] sm:min-h-[${MAX_ROWS * 12}px] xs:min-h-[${MAX_ROWS * 8}px] min-h-[${MAX_ROWS * 7}px]`,
            `lg:min-w-[${MAX_COLS * 17}px] md:min-w-[${MAX_COLS * 15}px] sm:min-w-[${MAX_COLS * 12}px] xs:min-w-[${MAX_COLS * 8}px] min-w-[${MAX_COLS * 7}px]`
        )}>
            {grid.map((r, rowIndex) => (
                <div key={rowIndex} className="flex">
                    {r.map((tile, tileIndex) => {
                        const { row, col, isStart, isEnd, isWall, isPath, isTraversed } = tile;
                        return (<div>
                            <Tile key={tileIndex} row={row} col={col} isStart={isStart} isEnd={isEnd} isWall={isWall} isPath={isPath} isTraversed={isTraversed} handleMouseDown={() => handleMouseDown(row, col)} handleMouseUp={() => handleMouseUp(row, col)} handleMouseEnter={() => handleMouseEnter(row, col)}/>
                        </div>)
                    })}

                </div>
            ))}
        </div>
    )
}