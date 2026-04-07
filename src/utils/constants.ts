import type { MazeSelectType } from "./types";

export const MAX_ROWS = 39;
export const MAX_COLS = 49;

export const START_TILE_CONFIG = {
    row: 1,
    col: 1,
    isStart: true,
    isEnd: false,
    isWall: false,
    isPath: false,
    distance: 0,
    isTraversed: false,
    parent: null,
}

export const END_TILE_CONFIG = {
    row: MAX_ROWS-2,
    col: MAX_COLS-2,
    isStart: false,
    isEnd: true,
    isWall: false,
    isPath: false,
    distance: Infinity,
    isTraversed: false,
    parent: null,
}

export const Base_Tile_Style = "lg:w-[17px] lg:h-[17px] md:w-[15px] md:h-[15px] sm:w-[12px] sm:h-[12px] xs:w-[8px] xs:h-[8px] w-[7px] h-[7px] border-t border-r border-sky-200";
export const Start_Tile_Style = Base_Tile_Style + " bg-green-400";
export const End_Tile_Style = Base_Tile_Style + " bg-red-400";
export const Wall_Tile_Style = Base_Tile_Style + " bg-gray-400";
export const Path_Tile_Style = Base_Tile_Style + " bg-yellow-400";
export const Traversed_Tile_Style = Base_Tile_Style + " bg-cyan-400";

export const MAZES: MazeSelectType[] = [
    { name: "None", value: "NONE" },
    { name: "Binary Tree", value: "Binary Tree" },
    { name: "Recursive Division", value: "Recursive Division" },
]