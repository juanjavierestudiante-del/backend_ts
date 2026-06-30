import { Mail, Lock, LogIn, RefreshCw } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../../components/ui/Button/Button";

export default function Login() {

  // =====================================================
  // HOOKS
  // =====================================================

  // Navegación entre páginas
  const navigate = useNavigate();

  // Función login del contexto
  const { login } = useAuth();

  // =====================================================
  // ESTADOS
  // =====================================================

  // Email del usuario
  const [email, setEmail] = useState("");

  // Contraseña del usuario
  const [password, setPassword] = useState("");

  // Mensajes de error
  const [error, setError] = useState("");

  // Valor ingresado en el captcha
  const [captchaInput, setCaptchaInput] = useState("");

   // =====================================================
  // GENERAR CAPTCHA CON LETRAS Y NÚMEROS
  // =====================================================
  const generarCaptcha = () => {

    // Caracteres permitidos
    const caracteres =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    // Variable donde se arma el captcha
    let captchaGenerado = "";

    // Longitud del captcha
    const longitud = 6;

    // Generar caracteres aleatorios
    for (let i = 0; i < longitud; i++) {

      // Posición aleatoria
      const randomIndex = Math.floor(
        Math.random() * caracteres.length
      );

      // Agregar caracter aleatorio
      captchaGenerado += caracteres[randomIndex];
    }

    // Retornar captcha final
    return captchaGenerado;
  };

  // Estado del captcha actual
  const [captcha, setCaptcha] = useState(() => generarCaptcha());

  // =====================================================
  // ENVIAR FORMULARIO
  // =====================================================
  const handleSubmit = (event) => {

    // Evita recargar la página
    event.preventDefault();

    // Limpia errores anteriores
    setError("");

    // =================================================
    // VALIDAR CAMPOS VACÍOS
    // =================================================
    if (!email || !password) {
      setError("Completa email y contraseña.");
      return;
    }

    // CAPTCHA validation placeholder removed (no-op)

    // =================================================
    // LOGIN
    // =================================================
    (async () => {
      const success = await login(email, password);
      if (success) {
        navigate("/perfil");
        return;
      }
      setError("Email o contraseña incorrectos.");
      setCaptcha(generarCaptcha());
      setCaptchaInput("");
    })();
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">

      <div className="w-full max-w-md">

        {/* TARJETA */}
        <div className="p-8 bg-white shadow-2xl rounded-2xl">

          {/* TÍTULO */}
          <h1 className="mb-2 text-3xl font-black text-center text-gray-800">
            INICIA SESIÓN
          </h1>

          <p className="mb-8 text-center text-gray-500">
            Bienvenido de nuevo
          </p>

          {/* FORMULARIO */}
          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* ================================================= */}
            {/* EMAIL */}
            {/* ================================================= */}
            <div>

              <label className="block mb-2 text-sm font-bold text-gray-700">
                Email
              </label>

              <div className="relative">

                <Mail
                  className="absolute text-gray-400 left-3 top-3"
                  size={20}
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full py-3 pl-10 pr-4 text-gray-800 placeholder-gray-400 transition bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* ================================================= */}
            {/* PASSWORD */}
            {/* ================================================= */}
            <div>

              <label className="block mb-2 text-sm font-bold text-gray-700">
                Contraseña
              </label>

              <div className="relative">

                <Lock
                  className="absolute text-gray-400 left-3 top-3"
                  size={20}
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full py-3 pl-10 pr-4 text-gray-800 placeholder-gray-400 transition bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* ================================================= */}
            {/* CAPTCHA MODERNO */}
            {/* ================================================= */}
            <div>

              <label className="block mb-2 text-sm font-bold text-gray-700">
                Verificación de Seguridad
              </label>

              {/* Caja principal */}
              <div className="p-4 border border-purple-200 shadow-sm bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">

                {/* Texto */}
                <p className="mb-3 text-sm text-gray-600">
                  Ingresa el código mostrado abajo
                </p>

                {/* CAPTCHA Y BOTÓN */}
                <div className="flex items-center gap-3">

                  {/* Código captcha */}
                  <div className="flex-1 py-4 text-center bg-white border border-purple-300 border-dashed shadow-inner rounded-xl">

                    <span className="text-3xl font-black tracking-[8px] text-purple-700 italic select-none">

                      {captcha}

                    </span>
                  </div>

                  {/* Botón refrescar */}
                  <Button
                    type="button"
                    onClick={() => {
                      setCaptcha(generarCaptcha());
                      setCaptchaInput("");
                    }}
                    className="p-4"
                    variant="primary"
                    size="md"
                  >
                    <RefreshCw size={22} />
                  </Button>
                </div>

                {/* Input captcha */}
                <input
                  type="text"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  placeholder="Escribe el código"
                  className="w-full px-4 py-3 mt-4 transition-all border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* ================================================= */}
            {/* ERROR */}
            {/* ================================================= */}
            {error && (
              <div className="p-3 text-sm text-red-600 border border-red-200 bg-red-50 rounded-xl">
                {error}
              </div>
            )}

            {/* ================================================= */}
            {/* BOTÓN LOGIN */}
            {/* ================================================= */}
            <Button type="submit" className="w-full" variant="primary" size="lg">
              <span className="inline-flex items-center gap-2"><LogIn size={20} />Iniciar Sesión</span>
            </Button>
          </form>

          {/* ================================================= */}
          {/* LINK REGISTRO */}
          {/* ================================================= */}
          <div className="mt-6 text-center">

            <p className="text-gray-600">

              ¿No tienes cuenta?{" "}

              <Link
                to="/registro"
                className="font-bold text-purple-600 hover:underline"
              >
                Regístrate aquí
              </Link>

            </p>
          </div>
        </div>
      </div>
    </div>
  );
}