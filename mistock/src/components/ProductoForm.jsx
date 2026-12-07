import { useState } from "react";

const Vacio = { nombre: "", categoria: "", precio: "", stock: ""};

function ProductoForm({ onAgregar }) {
  const [form, setForm] = useState(Vacio);
  const [errores, setErrores] = useState([]);

  const cambiar = (e) => {
    setForm({...form, [e.target.name]: e.target.value });
  };

  const validar = () => {
    const error = [];
    if (form.nombre.trim() === "") error.push("El nombre es obligatorio");
    if (form.nombre.trim().length > 60) error.push("El nombre no puede superar 60 caracteres.");
    if (form.categoria === "") error.push("Selecciona una categoria.");

    const precio = Number(form.precio);
    if (form.precio === "" || isNaN(precio) || precio <= 0)
      error.push("El precio debe ser un número mayor que cero, no cero ni negativo.");
    
    const stock = Number(form.stock);
    if (form.stock === "" || isNaN(stock) || stock <= 0 || !Number.isInteger(stock))
      error.push("El stock debe ser un numero entero igual o mayor a cero.");
    return error;
  };

  const enviar = (e) => {
    e.preventDefault();

    const error = validar();
    if (error.length > 0) {
      setErrores(error);
      return;  
    }
  }

  onAgregar({
    id: Date.now(),
    nombre: form.nombre.trim(),
    categoria: form.categoria,
    precio: Number(form.precio),
    stock: Number(form.stock),
  });

  setForm(Vacio);
  setErrores([]);

  return (
    <form className="card card-body mb-4 shadow-sm" onSubmit={enviar} noValidate>
      <h5 className="mb-3">Agregar producto</h5>

      {errores.length > 0 && (
        <div className="alert alert-danger">
          <ul className="mb-0">
            {errores.map((msg, i) => <li key={i}>{msg}</li>)}
          </ul>
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-5">
          <label className="form-label">Nombre</label>
          <input 
            className="form-control"
            name="nombre" 
            value={form.nombre}
            onChange={cambiar} />
        </div>

        <div className="col-md-3">
          <label className="form-label">Categoría</label>
          <select 
            className="form-select"
            name="categoria"
            value={form.categoria}
            onChange={cambiar}>
            <option value="">Selecciona...</option>
            <option>Periféricos</option>
            <option>Monitores</option>
            <option>Almacenamiento</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Precio</label>
          <input 
            type="number"
            className="form-control"
            name="precio"
            value={form.precio}
            onChange={cambiar} />
        </div>

        <div className="col-md-2">
          <label className="form-label">Stock</label>
          <input 
            type="number"
            className="form-control"
            name="stock"
            value={form.stock}
            onChange={cambiar} />
        </div>
      </div>
      <button className="btn btn-danger mt-3 align-self-start">
        Agregar al catálogo
      </button>
    </form>
  );
}

export default ProductoForm;