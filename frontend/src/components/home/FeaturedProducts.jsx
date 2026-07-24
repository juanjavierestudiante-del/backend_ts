import ProductCard from "../tienda/ProductCardVidrio";
import { useProductos } from "../../hooks/useCatalogo";

export default function FeaturedProducts() {
  const {
    data: productos = [],
    isLoading,
    isError,
  } = useProductos();

  

  const featured = productos.slice(0, 3);

  console.log("productos destacados", productos);

  return (
    <section className="px-4 py-16 mx-auto max-w-7xl">
      <h2 className="mb-12 text-3xl font-black text-center text-gray-800">
        PRODUCTOS DESTACADOS
      </h2>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {featured.map((producto) => (
          <ProductCard
            key={producto.idProducto}
            producto={producto}
          />
        ))}
      </div>
    </section>
  );
}