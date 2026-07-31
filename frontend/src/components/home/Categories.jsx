import { Link } from "react-router-dom";
import { useCategorias } from "../../hooks/useCatalogo";

export default function Categories() {
  const { data: categorias = [], isLoading } = useCategorias();

  if (isLoading) return null;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-black text-center mb-12 text-gray-800 font-display">
        CATEGORÍAS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categorias.map((categoria) => (
          <Link
            key={categoria.idCategoria}
            to={`/categoria/${categoria.slug}`}
            className="group bg-white rounded-card shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-200 transform hover:scale-105"
          >
            <div className="h-40 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-200">
              🎉
            </div>
            <div className="p-4 text-center">
              <h3 className="text-xl font-bold text-gray-800 font-display">{categoria.nombre}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
