import { Routes, Route } from "react-router-dom";
import CharacterList from "./pages/CharacterList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CharacterList />} />
    </Routes>
  );
}

export default App;