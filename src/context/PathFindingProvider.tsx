import { useState, type ReactNode } from "react";
import { PathFindingContext } from "./PathFindingContext";
import type { AlgorithmType, GridType, MazeType } from "../utils/types";
import { START_TILE_CONFIG, END_TILE_CONFIG } from "../utils/constants";
import { createGrid } from "../utils/helpers";

export const PathFindingContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [algorithm, setAlgorithm] = useState<AlgorithmType>("Dijkstra");
  const [maze, setMaze] = useState<MazeType>("NONE");
  const [grid, setGrid] = useState<GridType>(
    createGrid(START_TILE_CONFIG, END_TILE_CONFIG),
  );
  const [isGraphVisualized, setIsGraphVisualized] = useState<boolean>(false);

  return (
    <PathFindingContext.Provider
      value={{
        algorithm,
        setAlgorithm,
        maze,
        setMaze,
        grid,
        setGrid,
        isGraphVisualized,
        setIsGraphVisualized,
      }}
    >
      {children}
    </PathFindingContext.Provider>
  );
};