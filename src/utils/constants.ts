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
    parent: null,
}