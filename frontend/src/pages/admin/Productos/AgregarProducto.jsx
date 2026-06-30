import { useEffect, useState } from "react";
import { crearProducto, obtCategorias } from "../../../services/api";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";
import Select from "../../../components/ui/Select/Select";

export default function AgregarProducto() {
  const [categorias, setCategorias] = useState([]);
  const [guardando, setGuardando] = useState(false);

  const [Form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    rating: "",
    id_categoria: "",
  });

  const cargarCategorias = async () => {
    try {
      const data = await obtCategorias();
      setCategorias(data);
    } catch (error) { console.error(error); }
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { cargarCategorias(); }, []);

 const handleChange = (e) => {
  console.log(e.target.name, e.target.value);

  setForm({
    ...Form,
    [e.target.name]: e.target.value,
  });
};

const guardarProducto = async () => {
  setGuardando(true);
  try {
    const datos = {
      nombre: Form.nombre,
      descripcion: Form.descripcion,
      precio: parseFloat(Form.precio),
      stock: parseInt(Form.stock),
      rating: parseFloat(Form.rating),
      id_categoria: parseInt(Form.id_categoria),
    }

    await crearProducto(datos);
    alert("Producto creado correctamente");
    setForm({ nombre: "", descripcion: "", precio: "", stock: "", rating: "", id_categoria: "" });
  } catch (error) {
    console.error(error);
    alert("Error al crear producto");
  } finally {
    setGuardando(false);
  }
};

  const focusInput = (e) => {
    e.target.style.borderColor = "rgba(216, 180, 254, 0.7)";
    e.target.style.background = "rgba(255, 255, 255, 0.18)";
    e.target.style.boxShadow = "0 0 0 3px rgba(192, 132, 252, 0.15)";
  };
  const blurInput = (e) => {
    e.target.style.borderColor = "rgba(216, 180, 254, 0.3)";
    e.target.style.background = "rgba(255, 255, 255, 0.08)";
    e.target.style.boxShadow = "none";
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 15px",
    borderRadius: "12px",
    border: "1.5px solid rgba(216, 180, 254, 0.3)",
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    color: "#3b1f6e",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  const labelStyle = {
    fontSize: "12px",
    fontWeight: "600",
    color: "#6d28d9",
    letterSpacing: "0.01em",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginBottom: "6px",
  };

  const sectionLabel = {
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#7c3aed",
    marginBottom: "16px",
    marginTop: "0",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "820px",
        background: "rgba(255, 255, 255, 0.14)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        borderRadius: "28px",
        border: "1.5px solid rgba(216, 180, 254, 0.22)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.15) inset",
        overflow: "hidden",
      }}>

        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, rgba(192,132,252,0.55) 0%, rgba(232,121,160,0.55) 100%)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          padding: "28px 36px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              flexShrink: 0,
            }}>🎉</div>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: "22px",
                fontWeight: "700",
                color: "#fff",
                letterSpacing: "-0.01em",
              }}>Nuevo Producto</h1>
              <p style={{
                margin: "2px 0 0",
                fontSize: "13px",
                color: "rgba(255,255,255,0.75)",
              }}>Completá los datos para agregar al catálogo</p>
            </div>
          </div>
        </div>

        <div style={{ padding: "32px 36px 36px" }}>

          {/* Sección 1 */}
          <p style={sectionLabel}>
            Información del producto
            <span style={{ flex: 1, height: "1px", background: "linear-gradient(to right, rgba(216,180,254,0.4), transparent)" }} />
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>🏷️ Nombre</label>
              <Input name="nombre" value={Form.nombre} onChange={handleChange} placeholder="Ej: Globos metalizados x10" />
            </div>
            <div>
              <label style={labelStyle}>🗂️ Categoría</label>
              <Select name="id_categoria" value={Form.id_categoria} onChange={handleChange} options={[{ value: '', label: 'Seleccionar categoría' }, ...categorias.map(c=>({ value: c.id_categoria, label: c.nombre }))]} />
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>📝 Descripción</label>
            <textarea
              name="descripcion"
              placeholder="Describí el producto, materiales, colores disponibles, etc."
              value={Form.descripcion} onChange={handleChange}
              rows={3}
              style={{ ...inputStyle, resize: "none", lineHeight: "1.6" }}
              onFocus={focusInput} onBlur={blurInput}
            />
          </div>

          <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(216,180,254,0.25), transparent)", margin: "24px 0" }} />

          {/* Sección 2 */}
          <p style={sectionLabel}>
            Precio, stock y valoración
            <span style={{ flex: 1, height: "1px", background: "linear-gradient(to right, rgba(216,180,254,0.4), transparent)" }} />
          </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>💲 Precio</label>
              <div style={{ position: "relative" }}>
                <Input name="precio" type="number" placeholder="0.00" value={Form.precio} onChange={handleChange} icon={<span className="font-bold text-purple-700">$</span>} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>📦 Stock disponible</label>
              <Input type="number" name="stock" placeholder="Ej: 100" value={Form.stock} onChange={handleChange} />
            </div>
          </div>

          <div style={{ marginBottom: "0" }}>
            <label style={labelStyle}>⭐ Rating (0 – 5)</label>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <input
                type="range" name="rating" min="0" max="5" step="0.5"
                value={Form.rating || 0}
                onChange={handleChange}
                style={{ flex: 1, accentColor: "#c084fc", height: "4px" }}
              />
              <span style={{
                minWidth: "42px", textAlign: "center",
                background: "linear-gradient(135deg, #c084fc, #e879a0)",
                color: "#fff", borderRadius: "8px",
                padding: "4px 10px", fontSize: "13px", fontWeight: "700",
              }}>
                {parseFloat(Form.rating || 0).toFixed(1)}
              </span>
            </div>
          </div>

          {/* Botón */}
          <Button onClick={guardarProducto} disabled={guardando} className="w-full mt-7" variant="primary" size="lg">
            {guardando ? <>⏳ Guardando...</> : <>✨ Guardar producto</>}
          </Button>

        </div>
      </div>
    </div>
  );
}