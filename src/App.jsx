import { useState } from "react";
import "./App.css";
import Home from "./components/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { CartProvider } from "./components/ContextReducer";
function App() {
  const [count, setCount] = useState(0);

  return (
    <CartProvider>
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/loginuser" element={<Login/>} />
          <Route path="/createuser" element={<Signup/>} />
        </Routes>
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;
