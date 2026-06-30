// se quieta prueva
//import { products } from "../../data/products";
import ProductCard from "../tienda/ProductCard";
//react
import { useEffect, useState } from "react";
// importamos productos desde la api
import { obtProductos } from "../../services/api";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const data = await obtProductos();
        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        // no-op
      }
    };

    cargarProductos();
  }, []);

  const featured = products.slice(0, 3);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-black text-center mb-12 text-gray-800">
        PRODUCTOS DESTACADOS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
