import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { obtProductos, eliminarProducto } from "../../../services/api";
import Input from "../../../components/ui/Input/Input";
import Button from "../../../components/ui/Button/Button";

export default function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [eliminando, setEliminando] = useState(null);
  const navigate = useNavigate();

  const cargarProductos = async () => {
    setCargando(true);
    try {
      const data = await obtProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { cargarProductos(); }, []);

  async function handleEliminar(id) {
    if (!confirm("¿Eliminar este producto?")) return;
    setEliminando(id);
    try {
      await eliminarProducto(id);
      setProductos(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error(error);
      alert("Error al eliminar");
    } finally {
      setEliminando(null);
    }
  }

  const productosFiltrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.descripcion?.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.categoria?.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const renderEstrellas = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? "#c084fc" : "rgba(192,132,252,0.2)", fontSize: "13px" }}>★</span>
    ));

  const stockColor = (stock) => {
    if (stock === 0) return { bg: "rgba(185,28,28,0.25)", color: "#fca5a5" };
    if (stock < 15)  return { bg: "rgba(161,98,7,0.25)",  color: "#fde68a" };
    return             { bg: "rgba(109,40,217,0.25)", color: "#c4b5fd" };
  };

  // grilla: agregamos 140px para acciones (3 botones) y achicamos descripción
  const GRID = "60px 260px 630px 130px 90px 70px 80px 100px 140px";

  return (
    <div style={{ padding: "32px 24px", fontFamily: "'Inter','Segoe UI',sans-serif", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#3b1f6e", letterSpacing: "-0.02em" }}>
            Productos
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#8b5cf6" }}>
            {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? "s" : ""} encontrado{productosFiltrados.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Input
            placeholder="Buscar producto, descripción o categoría..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className="w-56"
          />
          <Button onClick={() => navigate("/admin/agregar-producto")} className="!px-4 !py-2">
            ＋ Nuevo producto
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <div style={{
        background: "rgba(30, 10, 60, 0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: "20px",
        border: "1.5px solid rgba(139,92,246,0.35)",
        boxShadow: "0 8px 32px rgba(109,40,217,0.18)",
        overflow: "hidden",
      }}>

        {/* Encabezado */}
        <div style={{
          display: "grid",
          gridTemplateColumns: GRID,
          padding: "12px 20px",
          background: "rgba(88,28,220,0.25)",
          borderBottom: "1px solid rgba(139,92,246,0.3)",
        }}>
          {["Img", "Nombre", "Descripción", "Categoría", "Precio", "Stock", "Rating", "Creado", "Acciones"].map((h, i) => (
            <span key={i} style={{
              fontSize: "11px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              color: "#c4b5fd",
              textAlign: i >= 6 ? "center" : "left",
            }}>{h}</span>
          ))}
        </div>

        {/* Filas */}
        {cargando ? (
          <div style={{ padding: "48px", textAlign: "center", color: "#a78bfa", fontSize: "14px" }}>
            Cargando productos...
          </div>
        ) : productosFiltrados.length === 0 ? (
          <div style={{ padding: "48px", textAlign: "center", color: "#a78bfa", fontSize: "14px" }}>
            No se encontraron productos
          </div>
        ) : (
          productosFiltrados.map((producto, idx) => {
            const img = producto.ImagenProductos?.[0]?.url;
            const sc = stockColor(producto.stock);
            const fecha = new Date(producto.fecha_creacion).toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "2-digit" });

            return (
              <div
                key={producto.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: GRID,
                  padding: "12px 20px",
                  alignItems: "center",
                  borderBottom: idx < productosFiltrados.length - 1 ? "1px solid rgba(139,92,246,0.12)" : "none",
                  background: idx % 2 === 0 ? "transparent" : "rgba(109,40,217,0.08)",
                  transition: "background 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(139,92,246,0.15)"}
                onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? "transparent" : "rgba(109,40,217,0.08)"}
              >
                {/* Imagen */}
                <div style={{ width: "40px", height: "40px", borderRadius: "10px", overflow: "hidden", border: "1.5px solid rgba(192,132,252,0.35)", flexShrink: 0 }}>
                  {img ? (
                    <img src={img} alt={producto.nombre} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🎈</div>
                  )}
                </div>

                {/* Nombre */}
                <div style={{ paddingRight: "10px", minWidth: 0 }}>
                  <div style={{ fontWeight: "700", fontSize: "14px", color: "#ede9fe", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={producto.nombre}>
                    {producto.nombre}
                  </div>
                </div>

                {/* Descripción — achicada */}
                <div style={{ paddingRight: "12px", minWidth: 0 }}>
                  <div style={{
                    fontSize: "11px",
                    color: "#a78bfa",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "130px",
                  }} title={producto.descripcion}>
                    {producto.descripcion || "—"}
                  </div>
                </div>

                {/* Categoría */}
                <div>
                  <span style={{
                    display: "inline-block", padding: "3px 10px", borderRadius: "20px",
                    background: "rgba(139,92,246,0.2)", color: "#ddd6fe",
                    fontSize: "11px", fontWeight: "600", whiteSpace: "nowrap",
                  }}>
                    {producto.categoria?.nombre || "—"}
                  </span>
                </div>

                {/* Precio */}
                <div style={{ fontWeight: "700", fontSize: "15px", color: "#ede9fe" }}>
                  ${parseFloat(producto.precio).toFixed(2)}
                </div>

                {/* Stock */}
                <div>
                  <span style={{
                    display: "inline-block", padding: "3px 8px", borderRadius: "8px",
                    background: sc.bg, color: sc.color, fontSize: "12px", fontWeight: "700",
                  }}>
                    {producto.stock}
                  </span>
                </div>

                {/* Rating */}
                <div style={{ textAlign: "center" }}>
                  {renderEstrellas(producto.rating)}
                </div>

                {/* Fecha */}
                <div style={{ fontSize: "12px", color: "#a78bfa", textAlign: "center" }}>
                  {fecha}
                </div>

                {/* Acciones — 3 botones */}
                <div style={{ display: "flex", gap: "4px", justifyContent: "center" }}>
                  <Button
                    onClick={() => navigate(`/admin/productos/editar/${producto.id}`)}
                    variant="ghost" size="sm" title="Editar"
                  >✏️</Button>

                  <Button
                    onClick={() => navigate(`/admin/productos/${producto.id}/imagenes`)}
                    variant="ghost" size="sm" title="Administrar imágenes"
                  >🖼️</Button>

                  <Button
                    onClick={() => handleEliminar(producto.id)}
                    variant="ghost" size="sm"
                    disabled={eliminando === producto.id}
                    className={eliminando === producto.id ? "opacity-50 cursor-not-allowed" : ""}
                    title="Eliminar"
                  >🗑️</Button>
                </div>

              </div>
            );
          })
        )}

        {/* Footer */}
        {!cargando && productosFiltrados.length > 0 && (
          <div style={{
            padding: "12px 20px",
            background: "rgba(88,28,220,0.2)",
            borderTop: "1px solid rgba(139,92,246,0.25)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <span style={{ fontSize: "12px", color: "#c4b5fd" }}>
              Total: <strong style={{ color: "#ddd6fe" }}>{productosFiltrados.length}</strong> productos
            </span>
            <span style={{ fontSize: "12px", color: "#c4b5fd" }}>
              Stock total: <strong style={{ color: "#ddd6fe" }}>{productosFiltrados.reduce((a, p) => a + p.stock, 0)}</strong> unidades
            </span>
          </div>
        )}
      </div>
    </div>
  );
}