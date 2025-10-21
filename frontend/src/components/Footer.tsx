export default function Footer() {
    return (
      <footer className="border-t bg-white mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center p-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Mi Proyecto</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="/about" className="hover:text-blue-600">Sobre mí</a>
            <a href="/contact" className="hover:text-blue-600">Contacto</a>
          </div>
        </div>
      </footer>
    );
  }
  