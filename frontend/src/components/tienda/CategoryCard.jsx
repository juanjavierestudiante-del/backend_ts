import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/tienda?category=${category.name}`}
      className="group bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
    >
      <div className="h-40 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
        {category.icon}
      </div>
      <div className="p-4 text-center">
        <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
      </div>
    </Link>
  );
}
