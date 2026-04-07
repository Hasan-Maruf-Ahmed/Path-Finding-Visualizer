import { useRef } from "react";
import { Grid } from "./components/Grid";
import { PathFindingContextProvider } from "./context/PathFindingContextProvider";
import { SpeedContextProvider } from "./context/SpeedContextProvider";
import { TileContextProvider } from "./context/TileContextProvider";

function App() {
  const isVisualizationRunning = useRef(false);
  return (
    <PathFindingContextProvider>
      <TileContextProvider>
        <SpeedContextProvider>
          <div className="h-screen w-screen flex flex-col">
            <Grid isVisualizationRunning={isVisualizationRunning} />
          </div>
        </SpeedContextProvider>
      </TileContextProvider>
    </PathFindingContextProvider>
  );
}

export default App;
