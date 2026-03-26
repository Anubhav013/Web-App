import "./App.css";
import MyInput from "./components/myinput";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./pages/home";
import Contact from "./pages/Contact";
import About from "./pages/About";




function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/Home">Home </Link> |
          <Link to="/about">About</Link> | {""}
          <Link to="/contact">Contact</Link>
        </nav>
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App