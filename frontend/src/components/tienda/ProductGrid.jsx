import ProductCard from "./ProductCardVidrio";





export default function ProductGrid({ products }) {
  
  if (products.length === 0) {
    return (
      <div className="py-12 text-center bg-white rounded-lg shadow-lg">
        <p className="text-xl text-gray-600">No hay productos disponibles</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      
    </div>
  );
}
