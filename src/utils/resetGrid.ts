import { Base_Tile_Style, MAX_COLS, MAX_ROWS, START_TILE_CONFIG, END_TILE_CONFIG} from "./constants";
import { isEqual } from "./helpers";
import type { GridType, TileType } from "./types";

export function resetGrid({grid, startTile: START_TILE_CONFIG, endTile: END_TILE_CONFIG}: {grid: GridType, startTile?: TileType, endTile?: TileType}) {
    for(let row=0; row<MAX_ROWS; row++){
        for(let col=0; col<MAX_COLS; col++){
            const tile = grid[row][col];
            tile.isWall = false;
            tile.isPath = false;
            tile.distance = 0;
            tile.isTraversed = false;
            tile.parent = null;
            if(!isEqual(startTile, tile) && !isEqual(endTile, tile)){
                const tileElement = document.getElementById(`${tile.row}-${tile.col}`);
                if(tileElement){
                    tileElement.className = Base_Tile_Style;
                }
                if(tile.row === MAX_ROWS-1){
                    tileElement?.classList.add("border-b");
                }
                if(tile.col === 0){
                    tileElement?.classList.add("border-l");
                }
            }
        }
    }
}