import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import * as api from "../../services/api";
import Button from "../ui/Button/Button";

export default function CartSummary({ items, total }) {
  const subtotal = total;
  const tax = subtotal * 0.1;
  const finalTotal = subtotal + tax;
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const pedido = await api.crearPedido({ total: finalTotal, id_usuario: user.id, estado: 'pendiente' });
      const id_pedido = pedido.id_pedido || pedido.id;
      for (const it of items) {
        await api.agregaDetallePedido({ cantidad: it.quantity, precio_unitario: it.price, id_pedido, id_producto: it.raw?.producto?.id || it.raw?.id_producto || it.id });
      }
      // notificar a la app que el carrito/pedidos cambiaron
      window.dispatchEvent(new CustomEvent('cart-updated'));
      navigate('/perfil');
    } catch (err) {
      console.error(err);
      alert('Error al crear el pedido');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-24">
      <h3 className="text-2xl font-bold mb-6">RESUMEN</h3>
      <div className="space-y-4 mb-6 pb-6 border-b">
        <div className="flex justify-between text-gray-700">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Envío:</span>
          <span>$0.00</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Impuestos (10%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>
      </div>
      <div className="flex justify-between text-2xl font-black mb-6">
        <span>TOTAL:</span>
        <span className="text-purple-600">${finalTotal.toFixed(2)}</span>
      </div>
      <Button onClick={handleCheckout} className="w-full mb-3" variant="primary" size="lg">
        Proceder al pago
      </Button>
      <Link
        to="/tienda"
        className="block w-full text-center border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-bold hover:bg-purple-50 transition-all duration-300"
      >
        Continuar comprando
      </Link>
    </div>
  );
}
