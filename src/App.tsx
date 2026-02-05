import { Grid } from "./components/Grid";
import { PathFindingContextProvider } from "./context/PathFindingContextProvider";
import { SpeedContextProvider } from "./context/SpeedContextProvider";
import { TileContextProvider } from "./context/TileContextProvider";

function App() {
  return (
    <PathFindingContextProvider>
      <TileContextProvider>
        <SpeedContextProvider>
          <div className="h-screen w-screen flex flex-col">
            <Grid />
          </div>
        </SpeedContextProvider>
      </TileContextProvider>
    </PathFindingContextProvider>
  );
}

export default App;
