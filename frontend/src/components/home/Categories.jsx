import { categories } from "../../data/products";
import CategoryCard from "../tienda/CategoryCard";

export default function Categories() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-black text-center mb-12 text-gray-800">
        CATEGORÍAS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
