type HeroProps = {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
  };
  
  export default function Hero({ title, subtitle, ctaText, ctaHref }: HeroProps) {
    return (
      <section className="bg-gray-50 py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-lg text-gray-600 mb-8">{subtitle}</p>
          <a
            href={ctaHref}
            className="inline-block bg-blue-600 text-white font-medium rounded-lg px-6 py-2 hover:bg-blue-700 transition"
          >
            {ctaText}
          </a>
        </div>
      </section>
    );
  }
  