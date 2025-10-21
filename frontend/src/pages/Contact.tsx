export default function Contact() {
    return (
      <section className="max-w-4xl mx-auto px-4 py-16 text-gray-800">
        <h2 className="text-3xl font-semibold mb-4">Contacto</h2>
        <p className="text-gray-600 mb-6">
          Si querés ponerte en contacto, podés completar el siguiente formulario o enviar un correo directamente.
        </p>
        <form className="grid gap-4 max-w-md">
          <input
            type="text"
            placeholder="Tu nombre"
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Tu correo"
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Tu mensaje"
            className="border border-gray-300 rounded-lg p-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
          >
            Enviar
          </button>
        </form>
      </section>
    );
  }
  