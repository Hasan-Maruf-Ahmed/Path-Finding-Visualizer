import { PathFindingContextProvider } from "./context/PathFindingContextProvider";
import { SpeedContextProvider } from "./context/SpeedContextProvider";
import { TileContextProvider } from "./context/TileContextProvider";

function App() {
  return (
    <PathFindingContextProvider>
      <TileContextProvider>
        <SpeedContextProvider>
          <h1 className="text-3xl font-bold underline">
            Hello world! How you doing?
          </h1>
        </SpeedContextProvider>
      </TileContextProvider>
    </PathFindingContextProvider>
  );
}

export default App;
