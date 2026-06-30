import { Mail, Lock, User, UserPlus } from "lucide-react";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Registro() {
  // Hook para navegar entre páginas
  const navigate = useNavigate();
  const { register } = useAuth();

  // Estado principal del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    password: "",
    confirmPassword: "",
  });

  // Estado para mostrar errores
  const [error, setError] = useState("");

  // =========================================================
  // FUNCION PARA EVALUAR LA FUERZA DE LA CONTRASEÑA
  // =========================================================
  const evaluarPassword = (password) => {
    // Variable que acumula puntos
    let fuerza = 0;

    // Tiene mínimo 8 caracteres
    if (password.length >= 8) fuerza++;

    // Tiene mayúsculas
    if (/[A-Z]/.test(password)) fuerza++;

    // Tiene minúsculas
    if (/[a-z]/.test(password)) fuerza++;

    // Tiene números
    if (/[0-9]/.test(password)) fuerza++;

    // Tiene caracteres especiales
    if (/[^A-Za-z0-9]/.test(password)) fuerza++;

    // Contraseña débil
    if (fuerza <= 2) {
      return {
        texto: "Débil",
        colorTexto: "text-red-600",
        colorBarra: "bg-red-500",
        ancho: "33%",
      };
    }

    // Contraseña media
    if (fuerza <= 4) {
      return {
        texto: "Media",
        colorTexto: "text-yellow-600",
        colorBarra: "bg-yellow-500",
        ancho: "66%",
      };
    }

    // Contraseña fuerte
    return {
      texto: "Fuerte",
      colorTexto: "text-green-600",
      colorBarra: "bg-green-500",
      ancho: "100%",
    };
  };

  // Resultado actual de la contraseña
  const seguridadPassword = evaluarPassword(formData.password);

  // =========================================================
  // ACTUALIZA LOS INPUTS
  // =========================================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // ENVÍO DEL FORMULARIO
  // =========================================================
  const handleSubmit = async (event) => {
    // Evita que la página se recargue
    event.preventDefault();

    // Limpia errores anteriores
    setError("");

    console.log('Registro: enviar formulario', formData);

    // Validar campos vacíos
    if (
      !formData.nombre ||
      !formData.correo ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Completa todos los campos.");
      return;
    }

    // Validar coincidencia de contraseñas
    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    // Validar longitud mínima
    if (formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
        // Enviar datos al backend usando el contexto
          const res = await register({ name: formData.nombre, email: formData.correo, password: formData.password });
          console.log('Registro: respuesta register', res);
          if (res?.error) {
            setError(res.error);
            return;
          }
          navigate("/perfil");
    } catch (error) {
      console.error('Registro: excepción en handleSubmit', error);
      // Error de express-validator
      if (error.response?.data?.errores) {
        setError(error.response.data.errores[0].msg);
        return;
      }

      // Error personalizado del backend
      if (error.response?.data?.error) {
        setError(error.response.data.error);
        return;
      }

      // Error general
      setError("Error al registrar usuario.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-8">
      <div className="w-full max-w-md">
        <div className="p-8 bg-white shadow-2xl rounded-2xl">
          {/* TÍTULO */}
          <h1 className="mb-2 text-3xl font-black text-center text-gray-800">
            REGÍSTRATE
          </h1>

          <p className="mb-8 text-center text-gray-500">Crea tu cuenta ahora</p>

          {/* FORMULARIO */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* ===================================================== */}
            {/* NOMBRE */}
            {/* ===================================================== */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Nombre Completo
              </label>

              <div className="relative">
                <User
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={20}
                />

                <Input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  icon={<User size={20} />}
                />
              </div>
            </div>

            {/* ===================================================== */}
            {/* CORREO */}
            {/* ===================================================== */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Correo Electrónico
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={20}
                />

                <Input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  icon={<Mail size={20} />}
                />
              </div>
            </div>

            {/* ===================================================== */}
            {/* CONTRASEÑA */}
            {/* ===================================================== */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Contraseña
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={20}
                />

                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  icon={<Lock size={20} />}
                />
              </div>

              {/* ================================================= */}
              {/* MOSTRAR SEGURIDAD SOLO SI ESCRIBE CONTRASEÑA */}
              {/* ================================================= */}
              {formData.password && (
                <div className="mt-3">
                  {/* Texto */}
                  <p
                    className={`text-sm font-semibold ${seguridadPassword.colorTexto}`}
                  >
                    Seguridad: {seguridadPassword.texto}
                  </p>

                  {/* Barra gris */}
                  <div className="w-full h-2 mt-2 overflow-hidden bg-gray-200 rounded-full">
                    {/* Barra de progreso */}
                    <div
                      className={`h-full transition-all duration-300 ${seguridadPassword.colorBarra}`}
                      style={{
                        width: seguridadPassword.ancho,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ===================================================== */}
            {/* CONFIRMAR CONTRASEÑA */}
            {/* ===================================================== */}
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Confirmar Contraseña
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-3 top-3.5 text-gray-400"
                  size={20}
                />

                <Input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  icon={<Lock size={20} />}
                />
              </div>
            </div>

            {/* ===================================================== */}
            {/* MENSAJE DE ERROR */}
            {/* ===================================================== */}
            {error && (
              <div className="p-3 text-sm text-red-600 border border-red-200 rounded-lg bg-red-50">
                {error}
              </div>
            )}

            {/* ===================================================== */}
            {/* BOTÓN */}
            {/* ===================================================== */}
            <Button type="submit" variant="primary" size="lg" className="w-full flex items-center justify-center gap-2">
              <UserPlus size={20} />
              Registrarse
            </Button>
          </form>

          {/* LOGIN */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              ¿Ya tienes cuenta?{" "}
              <Link
                to="/login"
                className="font-semibold text-purple-600 hover:underline"
              >
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
