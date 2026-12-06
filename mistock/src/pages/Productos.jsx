import ProductoCard from "../components/ProductoCard";
import { useState } from "react";

const eliminar = (id) => {
  if (!window.confirm("¿Desea eliminar este producto seleccionado?")) return;
  setProductos(productos.filter((p) => p.id !== id));
};

const agregar = (nuevo) => {
  setProductos([...productos, nuevo]);
};

<ProductoForm onAgregar={agregar} />

const cambiarStock = (id, delta) => {
  setProductos (
    productos.map((p) => {
      if (p.id !== id) return p;
      const nuevo = p.stock + delta;

      if (nuevo < 0) return p;
      return {...p, stock: nuevo };
    })
  );
};

<ProductoCard 
  key={p.id}
  producto={p}
  onEliminar={eliminar}
  onStock={cambiarStock} />

const INICIALES = [
  {
    id: 1, 
    nombre: "Teclado mecánico", 
    categoria: "Periféricos", 
    precio: 39990, 
    stock: 12
  },
  { 
    id: 2, 
    nombre: "Monitor 24\" ", 
    categoria: "Monitores", 
    precio: 129990, 
    stock: 5 
  },
  {id: 3, 
    nombre: "Mouse inalámbrico", 
    categoria: "Periféricos", 
    precio: 14990, 
    stock: 0 
  },
];

function Productos() {
  const [productos, setProductos] = useState(INICIALES);

  return (
    <div class="container">
      <h2 className="mb-4">Catálogo ({productos.lenght})</h2>

      {productoes.length === 0 && (
        <div>
          Todavia no hay productos. Agrega el primero con el formulario.
        </div>
      )}
      
      <div className="row">
       {productos.map((p) => (
        <ProductoCard key={p.id} producto={p} onEliminar={eliminar} />
       ))}
      </div>
    </div>
  );
}

export default Productos;