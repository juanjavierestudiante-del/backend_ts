import { promotions } from "../../data/products";

export default function Promotions() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-white rounded-lg mt-8">
      <h2 className="text-3xl font-black text-center mb-12 text-gray-800">
        PROMOCIONES
      </h2>
      <div className="space-y-4">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 rounded-lg text-white flex justify-between items-center hover:shadow-lg transition-shadow"
          >
            <div>
              <h3 className="text-2xl font-bold">{promo.title}</h3>
              <p className="text-white/80">{promo.description}</p>
            </div>
            <span className="text-4xl font-black">{promo.discount}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}
