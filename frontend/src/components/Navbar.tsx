import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="border-b bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold text-gray-800">
          Mi Proyecto
        </Link>
        <nav className="flex gap-6 text-gray-700 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600">Inicio</Link>
          <Link to="/about" className="hover:text-blue-600">Sobre mí</Link>
          <Link to="/contact" className="hover:text-blue-600">Contacto</Link>
        </nav>
      </div>
    </header>
  );
}
