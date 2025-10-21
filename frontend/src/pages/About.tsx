export default function About() {
    return (
      <section className="max-w-4xl mx-auto px-4 py-16 text-gray-800">
        <h2 className="text-3xl font-semibold mb-4">Sobre el proyecto</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Este proyecto fue creado como plantilla base para desarrollar sitios web con React y Node.js. 
          Permite iniciar rápidamente un entorno full stack funcional, con estructura organizada y dependencias preconfiguradas.
        </p>
        <p className="text-gray-600 leading-relaxed">
          El frontend está construido con React + Vite + TailwindCSS, mientras que el backend usa Node.js y Express. 
          El objetivo es brindar una base simple, limpia y escalable para cualquier tipo de desarrollo web.
        </p>
      </section>
    );
  }
  