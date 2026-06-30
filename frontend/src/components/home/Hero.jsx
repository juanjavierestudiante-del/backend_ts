import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full h-96 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 flex items-center justify-center text-center text-white overflow-hidden">
      {/* Fondo animado */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-400 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Contenido */}
      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-6xl font-black mb-4">
          TODO PARA TU FIESTA
        </h1>
        <p className="text-lg md:text-xl mb-8 text-white/90">
          Decoraciones, regalos y cotillones para celebraciones inolvidables
        </p>
        <Link
          to="/tienda"
          className="inline-block px-8 py-3 bg-white text-purple-600 font-bold rounded-full hover:bg-pink-100 transition-all duration-300 transform hover:scale-105"
        >
          Comprar Ahora
        </Link>
      </div>
    </section>
  );
}
