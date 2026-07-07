import { BrowserRouter, Routes, Route } from "react-router-dom";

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
//type Script
import MenuCategorias from "./components/Categoria/MenuCategorias"; // no lo estoy usando, pero lo dejo por si acaso
import PaginaProducto from "./pages/Producto/PaginaProducto";
import PaginaCategoria from "./pages/Categoria/PaginaCategoria";
import Catalogo from "./pages/Catalogo/PaginaCatalogo";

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
          {/*jsx*/}
          <Route path="/" element={<Home />} />
          <Route path="/tienda" element={<Tienda />} />
          <Route path="/producto/:id" element={<Producto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/contactos" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/perfil" element={<Perfil />} />
          {/* Administración */}
          <Route path="/admin/agregar-producto" element={<AgregarProducto />} />
          <Route
            path="/admin/mostrar-productos"
            element={<ListarProductos />}
          />
          <Route
            path="/admin/productos/:id/imagenes"
            element={<AdminImagenes />}
          />
          //RUTAS DE LA MIGRACCION DE TSX
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
