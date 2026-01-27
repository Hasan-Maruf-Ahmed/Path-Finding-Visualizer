import { PathFindingContextProvider } from "./context/PathFindingProvider";

function App() {
  return (
    <PathFindingContextProvider>
      <h1 className="text-3xl font-bold underline">
        Hello world! How you doing?
      </h1>
    </PathFindingContextProvider>
  );
}

export default App;
