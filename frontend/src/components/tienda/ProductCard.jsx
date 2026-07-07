// lo descartamos por ahora, pero lo dejamos para referencia futura
import { Link } from "react-router-dom";
import { ShoppingCart ,Star} from "lucide-react";

export default function ProductCard({ product }){
  
  const imagen =
    product.ImagenProductos?.[0]?.url ||
    "https://res.cloudinary.com/dslh6rwix/image/upload/q_auto/f_auto/v1780528934/logo_eolnrp.png";

  return (
    <div className="overflow-hidden transition-all duration-300 border shadow-xl group rounded-3xl border-white/30 bg-white/20 backdrop-blur-xl hover:-translate-y-2 hover:shadow-2xl">
      
      {/* Imagen */}
      <div className="relative overflow-hidden h-96">
        <Link to={`/producto/${product.id}`} className="absolute inset-0 z-10" />
        <img
          src={imagen}
          alt={product.nombre}
          
          className="object-cover w-full h-full transition-transform duration-500 opacity-50 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent" />
      </div>

      {/* Contenido */}
      <div className="p-5">
        {/* Nombre */}
        <h3 className="mb-4 text-xl font-bold line-clamp-2 text-slate-800">
          {product.nombre}
        </h3>

        {/* Rating + Precio */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={18}
                className={
                  index < product.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-slate-200 text-slate-200"
                }
              />
            ))}

            <span className="ml-2 text-sm font-semibold text-slate-600">
              {product.rating}/5
            </span>
          </div>

          <span className="text-2xl font-extrabold text-purple-700">
            Bs. {product.precio}
          </span>
        </div>

        {/* Botón */}
        <a
          href={`/producto/${product.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
        >
          <ShoppingCart size={18} />
          Ver producto
        </a>
      </div>
    </div>
  );
}