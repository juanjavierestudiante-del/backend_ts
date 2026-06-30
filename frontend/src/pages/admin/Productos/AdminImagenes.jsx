import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtImagenesPorProducto, insertarImagen, borrarImagen } from "../../../services/api";
import Button from "../../../components/ui/Button/Button";

export default function AdminImagenes() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [imagenes, setImagenes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [subiendo, setSubiendo] = useState(false);
  const [eliminando, setEliminando] = useState(null);
  const [preview, setPreview] = useState(null);
  const [archivo, setArchivo] = useState(null);

  const cargarImagenes = async () => {
    setCargando(true);
    try {
      const data = await obtImagenesPorProducto(id);
      setImagenes(data);
      console.log("Imágenes cargadas:", data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargarImagenes(); }, [id]);

  const handleArchivo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setArchivo(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubir = async () => {
    if (!archivo) return;
    setSubiendo(true);
    try {
      const formData = new FormData();
      formData.append("imagen", archivo);
      await insertarImagen(id, formData);
      setArchivo(null);
      setPreview(null);
      await cargarImagenes();
    } catch (error) {
      console.error(error);
      alert("Error al subir la imagen");
    } finally {
      setSubiendo(false);
    }
  };

  const handleEliminar = async (idImagen) => {
    if (!confirm("¿Eliminar esta imagen?")) return;
    setEliminando(idImagen);
    try {
      await borrarImagen(idImagen);
      setImagenes(prev => prev.filter(img => img.id_imagen !== idImagen));
    } catch (error) {
      console.error(error);
      alert("Error al eliminar la imagen");
    } finally {
      setEliminando(null);
    }
  };

  return (
    <div style={{ padding: "32px 24px", fontFamily: "'Inter','Segoe UI',sans-serif", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
        <button
          onClick={() => navigate("/admin/mostrar-productos")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: "#8b5cf6" }}
        >
          ←
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "700", color: "#3b1f6e", letterSpacing: "-0.02em" }}>
            Administrar imágenes
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#8b5cf6" }}>
            Producto ID: {id} · {imagenes.length} imagen{imagenes.length !== 1 ? "es" : ""}
          </p>
        </div>
      </div>

      {/* Subir imagen */}
      <div style={{
        background: "rgba(30,10,60,0.75)",
        backdropFilter: "blur(20px)",
        borderRadius: "20px",
        border: "1.5px solid rgba(139,92,246,0.35)",
        boxShadow: "0 8px 32px rgba(109,40,217,0.18)",
        padding: "24px",
        marginBottom: "24px",
      }}>
        <p style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "700", color: "#c4b5fd", textTransform: "uppercase", letterSpacing: "0.07em" }}>
          Subir nueva imagen
        </p>

        <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", flexWrap: "wrap" }}>

          {/* Preview */}
          <div style={{
            width: "100px", height: "100px", borderRadius: "12px",
            border: "2px dashed rgba(139,92,246,0.4)",
            background: "rgba(109,40,217,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            overflow: "hidden", flexShrink: 0,
          }}>
            {preview
              ? <img src={preview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : <span style={{ fontSize: "28px" }}>🖼️</span>
            }
          </div>

          {/* Controles */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <label style={{
              display: "inline-block", padding: "9px 18px",
              background: "rgba(109,40,217,0.25)", color: "#c4b5fd",
              borderRadius: "10px", border: "1.5px solid rgba(139,92,246,0.35)",
              fontSize: "13px", fontWeight: "600", cursor: "pointer",
            }}>
              Elegir archivo
              <input type="file" accept="image/*" onChange={handleArchivo} style={{ display: "none" }} />
            </label>

            {archivo && (
              <span style={{ fontSize: "12px", color: "#a78bfa" }}>{archivo.name}</span>
            )}

            <Button
              onClick={handleSubir}
              disabled={!archivo || subiendo}
              className={!archivo || subiendo ? "opacity-50 cursor-not-allowed" : ""}
            >
              {subiendo ? "Subiendo..." : "⬆️ Subir imagen"}
            </Button>
          </div>
        </div>
      </div>

      {/* Galería */}
      <div style={{
        background: "rgba(30,10,60,0.75)",
        backdropFilter: "blur(20px)",
        borderRadius: "20px",
        border: "1.5px solid rgba(139,92,246,0.35)",
        boxShadow: "0 8px 32px rgba(109,40,217,0.18)",
        padding: "24px",
      }}>
        <p style={{ margin: "0 0 20px", fontSize: "14px", fontWeight: "700", color: "#c4b5fd", textTransform: "uppercase", letterSpacing: "0.07em" }}>
          Imágenes actuales
        </p>

        {cargando ? (
          <div style={{ textAlign: "center", color: "#a78bfa", padding: "40px" }}>Cargando imágenes...</div>
        ) : imagenes.length === 0 ? (
          <div style={{ textAlign: "center", color: "#6b5fa0", padding: "40px", fontSize: "14px" }}>
            Este producto no tiene imágenes todavía
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "16px" }}>
            {imagenes.map((img) => (
              <div key={img.id_imagen} style={{
                borderRadius: "12px", overflow: "hidden",
                border: "1.5px solid rgba(139,92,246,0.25)",
                background: "rgba(109,40,217,0.1)",
                position: "relative",
              }}>
                <img
                  src={img.url}
                  alt={`imagen-${img.id_imagen}`}
                  style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }}
                />
                <div style={{ padding: "8px", display: "flex", justifyContent: "center" }}>
                  <button
                    onClick={() => handleEliminar(img.id_imagen)}
                    disabled={eliminando === img.id_imagen}
                    style={{
                      background: "rgba(200,40,40,0.2)", border: "1px solid rgba(200,40,40,0.4)",
                      color: "#fca5a5", borderRadius: "8px", padding: "5px 14px",
                      fontSize: "12px", fontWeight: "600", cursor: "pointer",
                      opacity: eliminando === img.id_imagen ? 0.5 : 1,
                    }}
                  >
                    {eliminando === img.id_imagen ? "Eliminando..." : "🗑️ Eliminar"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}