import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, ShoppingCart, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import * as api from "../../services/api";
import Button from "../ui/Button/Button";
import Input from "../ui/Input/Input";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const logo= "https://res.cloudinary.com/dslh6rwix/image/upload/q_auto/f_auto/v1780528934/logo_eolnrp.png";
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!user) {
        setCartCount(0);
        return;
      }
      try {
        const data = await api.obtenerCarritoPorUsuario(user.id);
        const detalles = data?.detalles || [];
        const total = detalles.reduce((s, d) => s + (d.cantidad || 0), 0);
        if (mounted) setCartCount(total);
      } catch {
        if (mounted) setCartCount(0);
      }
    };
    load();

    const handler = () => {
      load();
    };
    window.addEventListener("cart-updated", handler);
    return () => {
      mounted = false;
      window.removeEventListener("cart-updated", handler);
    };
  }, [user]);

  const navLinks = [
    { to: "/", label: "Inicio" },
    { to: "/tienda", label: "Tienda" },
    { to: "/nosotros", label: "Nosotros" },
    { to: "/contactos", label: "Contacto" },
    //catalogo segunda etapa de Pryecto catalogo 
    { to: "/catalogo", label: "Catalogo" },
    
  ];

  return (
    <nav className="sticky top-0 z-50 text-white border-b shadow-lg backdrop-blur-md bg-gradient-to-r from-purple-600/90 via-purple-500/90 to-pink-500/90 border-white/10 " >
      <div className="w-full px-4 mx-auto max-w-7xl">
        {/* ESTRUCTURA PRINCIPAL (3 Columnas en Desktop) */}
        <div className="grid items-center grid-cols-2 lg:grid-cols-3 h-[5.3rem]">
          
          {/* 1. COLUMNA IZQUIERDA: LOGO */}
          <div className="flex justify-start">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="inset-0 transition duration-300 rounded-full opacity-75 bg-gradient-to-r from-pink-400 to-purple-400 blur group-hover:opacity-100"></div>
                <img
                  src={logo}
                  className="w-44"
                  alt="Logo"
                />
              </div>
              <div className="flex-col hidden sm:flex">
                <span className="text-xl font-black text-transparent bg-gradient-to-r from-white to-pink-100 bg-clip-text">
                  Trinity
                </span>
                <span className="text-xs font-semibold tracking-wider text-pink-200">PARTY & EVENTS</span>
              </div>
            </Link>
          </div>

          {/* 2. COLUMNA CENTRAL: ENLACES (Solo Desktop) */}
          <div className="items-center justify-center hidden gap-2 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative px-4 py-2 text-sm font-semibold text-white transition-all duration-300 group hover:text-pink-100"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* 3. COLUMNA DERECHA: ACCIONES (Buscar, Carrito, Perfil) */}
          <div className="flex items-center justify-end gap-2 sm:gap-4">
            {/* Buscador de escritorio */}
            <div className="relative hidden md:block group">
              <Input placeholder="Buscar..." className="w-40 xl:w-48" icon={<Search className="w-4 h-4 text-white/60" />} />
            </div>

            {/* Icono Buscar para pantallas muy pequeñas */}
            <Button className="p-2.5 rounded-full md:hidden" variant="ghost" size="sm">
              <Search className="w-5 h-5" />
            </Button>

            {/* Carrito (solo si está logueado) */}
            {user && (
              <Link
                to="/carrito"
                className="relative p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 group"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-pink-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-purple-600">
                  {cartCount}
                </span>
              </Link>
            )}

            {/* Perfil / Login */}
            {user ? (
              <Link
                to="/perfil"
                className="flex items-center gap-2 px-3 py-2 transition-all duration-300 rounded-full bg-white/10 hover:bg-white/20"
              >
                <User className="w-5 h-5" />
                <span className="hidden text-sm font-semibold text-white sm:inline">{user.name.split(" ")[0]}</span>
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="px-3 py-2 text-sm font-semibold transition-all duration-300 rounded-full bg-white/10 hover:bg-white/20"
              >
                Login
              </Link>
            )}

            {/* BOTÓN HAMBURGUESA MOBILE */}
            <div className="ml-2 lg:hidden">
              <Button onClick={() => setOpen(!open)} className="p-2.5 rounded-lg" variant="ghost" size="sm">
                {!open ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </Button>
            </div>
          </div>

        </div>

        {/* MENÚ DESPLEGABLE MÓVIL */}
        {open && (
          <div className="pb-6 duration-200 border-t lg:hidden border-white/10 animate-in fade-in">
            <div className="flex flex-col gap-1 mt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block px-4 py-3 font-medium text-white transition-colors rounded-lg hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}