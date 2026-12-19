
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Habits from "./pages/Habits";

function App(){

  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/habits" element={<Habits />} />
      </Routes>
    </BrowserRouter>
  
  );
}

export default App;
