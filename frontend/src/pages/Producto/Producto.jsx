import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import * as api from "../../services/api";
import { obt3ProductosRelacionados, obtProductoPorId } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Alert from "../../components/ui/Alert/Alert";

// COMPONENTES HIJOS
import ProductoGaleria from "../../components/Producto/ProductoGaleria";
import ProductoDetalles from "../../components/Producto/ProductoDetalles";
import ProductosRelacionados from "../../components/Producto/ProductosRelacionados";

export default function Producto() {
  // =========================
  // ESTADOS
  // =========================
  const [product, setProducts] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [showAlert, setShowAlert] = useState(false);

  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // =========================
  // CARGAR PRODUCTO
  // =========================
  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const [productoData, relacionadosData] = await Promise.all([
          obtProductoPorId(id),
          obt3ProductosRelacionados(id),
        ]);
        setProducts(productoData);
        setRelated(relacionadosData);
      } catch (error) {
        console.error(error);
      }
    };

    cargarProducto();
  }, [id]);

  // =========================
  // AGREGAR AL CARRITO
  // =========================
  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      let carritoData = null;

      try {
        carritoData = await api.obtenerCarritoPorUsuario(user.id);
      } catch {
        carritoData = null;
      }

      if (!carritoData || !carritoData.carrito || carritoData.carrito.length === 0) {
        const nuevoCarrito = await api.crearCarrito({ id_usuario: user.id });
        carritoData = { carrito: nuevoCarrito, detalles: [] };
      }

      const id_carrito = carritoData.carrito.id_carrito || carritoData.carrito.id;

      await api.agregaDetalleCarrito({
        cantidad: quantity,
        id_carrito,
        id_producto: product.id,
      });

      window.dispatchEvent(new CustomEvent("cart-updated"));

      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 1000);
    } catch (error) {
      console.error(error);
      alert("No se pudo agregar el producto al carrito");
    }
  };

  // =========================
  // PRODUCTO NO ENCONTRADO
  // =========================
  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold">Producto no encontrado</h1>
          <Link to="/tienda" className="font-bold text-purple-600 hover:underline">
            Volver a tienda
          </Link>
        </div>
      </div>
    );
  }

  // =========================
  // RENDER
  // =========================
  return (
    <div className="min-h-screen">
      <div className="px-4 py-8 mx-auto max-w-7xl">

        {/* ALERTA DE ÉXITO */}
        {showAlert && (
          <Alert type="success" onDismiss={() => setShowAlert(false)} className="mb-4">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} />
              <span className="font-medium">Producto agregado al carrito correctamente</span>
            </div>
          </Alert>
        )}

        {/* PRODUCTO PRINCIPAL */}
        <div className="mb-12 overflow-hidden bg-white rounded-lg shadow-lg">
          <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2">
            <ProductoGaleria
              imagenes={product.ImagenProductos}
              nombre={product.nombre}
            />
            <ProductoDetalles
              product={product}
              quantity={quantity}
              setQuantity={setQuantity}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>

        {/* PRODUCTOS RELACIONADOS */}
        <ProductosRelacionados productos={related} />

      </div>
    </div>
  );
}
