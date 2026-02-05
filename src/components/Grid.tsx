import { usePathFinding } from "../hooks/usePathFinding";
import { cn } from "../utils/cn";
import { MAX_COLS, MAX_ROWS } from "../utils/constants";
import { Tile } from "./Tile";

export function Grid() {
    const { grid } = usePathFinding();
    
    return (
        <div className={cn(
            "flex flex-col justify-center items-center",
            `lg:min-h-[${MAX_ROWS * 17}px] md:min-h-[${MAX_ROWS * 15}px] sm:min-h-[${MAX_ROWS * 12}px] xs:min-h-[${MAX_ROWS * 8}px] min-h-[${MAX_ROWS * 7}px]`,
            `lg:min-w-[${MAX_COLS * 17}px] md:min-w-[${MAX_COLS * 15}px] sm:min-w-[${MAX_COLS * 12}px] xs:min-w-[${MAX_COLS * 8}px] min-w-[${MAX_COLS * 7}px]`
        )}>
            {grid.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                    {row.map((tile, tileIndex) => {
                        const { row, col, isStart, isEnd, isWall, isPath, isTraversed } = tile;
                        return (<div>
                            <Tile key={tileIndex} row={row} col={col} isStart={isStart} isEnd={isEnd} isWall={isWall} isPath={isPath} isTraversed={isTraversed}/>
                        </div>)
                    })}

                </div>
            ))}
        </div>
    )
}