import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// ====================
// Páginas
// ====================

import Home from "./pages/Home/Home";
import Home2 from "./pages/Home/Home2";
import Tienda from "./pages/Tienda/Tienda";
import Producto from "./pages/Producto/Producto";
import Carrito from "./pages/Carrito/Carrito";
import Contacto from "./pages/Contacto/Contacto";
import Nosotros from "./pages/Nosotros/Nosotros";
import Login from "./pages/Login/Login";
import Registro from "./pages/Registro/Registro";
import Perfil from "./pages/Perfil/Perfil";

// ====================
// Administración
// ====================

import AgregarProducto from "./pages/admin/Productos/AgregarProducto";
import ListarProductos from "./pages/admin/Productos/ListarProductos";
import AdminImagenes from "./pages/admin/Productos/AdminImagenes";
// ====================
// TypeScript
// ====================
import MenuCategorias from "./components/Categoria/MenuCategorias"; // no lo estoy usando, pero lo dejo por si acaso
import PaginaProducto from "./pages/Producto/PaginaProducto";
import PaginaCategoria from "./pages/Categoria/PaginaCategoria";
import Catalogo from "./pages/Catalogo/PaginaCatalogo";
// nuevo LoginPage.tsx
import LoginPage from "./pages/admin/LoginPage";
import DashboardPage from "./pages/admin/DashboardPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";
import ProductoFormPage from "./pages/admin/ProductoFormPage";
import ProductosPage from "./pages/admin/ProductosPage";
import ProductoDetallePage from "./pages/admin/ProductoDetallePage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* prueva TypeScript*/}
          <Route path="/home2" element={<Home2 />} />
          <Route path="/productos/:slug" element={<PaginaProducto />} />
          <Route path="/categoria/:slug" element={<Catalogo />} />
          <Route path="/catalogo" element={<Catalogo />} />
          {/* fin prueva TypeScript*/}
          {/*jsx*/}
          <Route path="/" element={<Home />} />
          <Route path="/tienda" element={<Tienda />} />
          <Route path="/producto/:id" element={<Producto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/contactos" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
          {/* login page de TypeScript */}
          <Route path="/admin/login" element={<LoginPage />} />
          {/* ── ADMIN: RUTAS PROTEGIDAS CON LAYOUT ─── */}
          {/* Todo lo que va adentro de AdminLayout requiere token */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* Outlet de AdminLayout renderiza estas páginas hijas */}
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="productos" element={<ProductosPage />} />
            <Route path="productos/nuevo" element={<ProductoFormPage />} />
            {/*dejamos de usar este formulario de producto*/}
            {/* <Route path="productos/:id/editar" element={<ProductoFormPage />} /> */}
            {/*nuevas rutas de administración*/}
              <Route path="productos/:id/editar" element={<ProductoDetallePage />} />
              <Route path="productos/:id" element={<ProductoDetallePage />} />
            {/* Acá van a ir: productos, categorias, inventario, etc. */}
          </Route>

          {/* rutas de  login, registro y perfil JSX*/}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/perfil" element={<Perfil />} />
          {/* Administración probablemte lo borremos  JSX */}
          <Route path="/admin/agregar-producto" element={<AgregarProducto />} />
          <Route
            path="/admin/mostrar-productos"
            element={<ListarProductos />}
          />
          <Route
            path="/admin/productos/:id/imagenes"
            element={<AdminImagenes />}
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
