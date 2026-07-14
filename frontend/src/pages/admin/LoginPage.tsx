import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Label, TextInput, Alert, Spinner } from "flowbite-react";

import { HiMail, HiLockClosed, HiInformationCircle } from "react-icons/hi";

import { loginAdmin } from "../../services/admin/auth.api";
import { useAuthStore } from "../../store/auth.store";

export default function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { usuario, token } = await loginAdmin(email, password);

      setAuth(usuario, token);

      navigate("/admin/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <Card className="w-full max-w-md">
        {/* Logo / título */}
        <div className="mb-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Trinity Party</h1>

          <p className="text-sm text-gray-500">Panel de Administración</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div>
            <Label htmlFor="email" className="block mb-1">
              Email
            </Label>

            <TextInput
              id="email"
              type="email"
              icon={HiMail}
              placeholder="admin@trinityparty.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Contraseña */}
          <div>
            <Label htmlFor="password" className="block mb-1">
              Contraseña
            </Label>

            <TextInput
              id="password"
              type="password"
              icon={HiLockClosed}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Error del backend */}
          {error && (
            <Alert color="failure" icon={HiInformationCircle}>
              {error}
            </Alert>
          )}

          {/* Botón */}
          <Button type="submit" disabled={loading}>
            {loading && <Spinner size="sm" className="mr-2" />}

            {loading ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
