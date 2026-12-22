
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Habits from "./pages/Habits";
import Sudoku from "./pages/Sudoku";

function App(){

  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/sudoku" element={<Sudoku />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
