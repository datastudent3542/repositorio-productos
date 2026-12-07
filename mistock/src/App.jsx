import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import Detalle from "./pages/Detalle";
import NoEncontrada from "./pages/NoEncontrada";

function App() {
  return (
    <>
      {/*Menú va fuera de Routes*/}
      <Navbar/>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" elenent={<Productos/>} />
        <Route path="/producto/:id" element={<Detalle/>} />
        <Route path="*" element={<NoEncontrada/>} />
      </Routes>
    </>
  );
}

export default App;
