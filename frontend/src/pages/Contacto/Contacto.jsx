import { Mail, Phone, MapPin } from "lucide-react";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";

export default function Contacto() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-black text-center mb-12 text-gray-800">
          CONTACTO
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Información de contacto */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <Mail className="text-purple-600" size={32} />
                <div>
                  <h3 className="font-bold text-gray-800">Email</h3>
                  <p className="text-gray-600">info@trinity.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <Phone className="text-purple-600" size={32} />
                <div>
                  <h3 className="font-bold text-gray-800">Teléfono</h3>
                  <p className="text-gray-600">+34 123 456 789</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <MapPin className="text-purple-600" size={32} />
                <div>
                  <h3 className="font-bold text-gray-800">Ubicación</h3>
                  <p className="text-gray-600">Calle Principal 123, Madrid</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Envíanos un mensaje
            </h2>
            <form className="space-y-4">
              <div>
                <Input placeholder="Tu nombre" />
              </div>
              <div>
                <Input placeholder="tu@email.com" type="email" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Mensaje
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                  placeholder="Tu mensaje aquí..."
                ></textarea>
              </div>
              <Button type="submit" className="w-full" variant="primary">
                Enviar
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
