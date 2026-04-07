import { cn } from "../utils/cn";
import { Base_Tile_Style, Path_Tile_Style, Traversed_Tile_Style, Wall_Tile_Style, End_Tile_Style, Start_Tile_Style, MAX_ROWS } from "../utils/constants";


interface MouseFunction {
    (row: number, col: number): void;
}

export function Tile({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  isPath,
  isTraversed,
  handleMouseDown,
  handleMouseUp,
  handleMouseEnter,
}: {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isPath: boolean;
  isTraversed: boolean;
  handleMouseDown: MouseFunction;
  handleMouseUp: MouseFunction;
  handleMouseEnter: MouseFunction;
}) {
    let tileTypeTile;

    if (isStart) {
        tileTypeTile = Start_Tile_Style;
    }else if (isEnd) {
        tileTypeTile = End_Tile_Style;
    }else if (isWall) {
        tileTypeTile = Wall_Tile_Style;
    }else if (isPath) {
        tileTypeTile = Path_Tile_Style;
    }else if (isTraversed) {
        tileTypeTile = Traversed_Tile_Style;
    }else {
        tileTypeTile = Base_Tile_Style;
    }

    const borderStyle = row === MAX_ROWS-1 ? "border-b" : col === 0 ? "border-l" : "";
    const edgeStyle = row === MAX_ROWS-1 && col === 0 ? "border-l" : "";
  return (
    <div className={cn(tileTypeTile, borderStyle, edgeStyle)} onMouseDown={() => handleMouseDown(row, col)} onMouseUp={() => handleMouseUp(row, col)} onMouseEnter={() => handleMouseEnter(row, col)}></div>
  );
}
