export default function Home() {
  const productos = [
    {
      nombre: "Xerjoff Erba Pura",
      precios: { "10ml": 220000, "5ml": 120000, "3ml": 80000 },
      imagen: "/erba-pura.jpg",
    },
    {
      nombre: "Jean Paul Gaultier Le Beau Le Parfum",
      precios: { "10ml": 115000, "5ml": 70000, "3ml": 50000 },
      imagen: "/le-beau-parfum.jpg",
    },
    {
      nombre: "Al Haramain Amber Oud Gold Edition",
      precios: { "10ml": 75000, "5ml": 55000, "3ml": 40000 },
      imagen: "/amber-oud.jpg",
    },
    {
      nombre: "Jean Paul Gaultier Le Male Elixir",
      precios: { "10ml": 110000, "5ml": 65000, "3ml": 45000 },
      imagen: "/le-male-elixir.jpg",
    },
    {
      nombre: "Jean Paul Gaultier Le Beau EDT",
      precios: { "10ml": 85000, "5ml": 55000, "3ml": 40000 },
      imagen: "/le-beau-edt.jpg",
    },
    {
      nombre: "Jean Paul Gaultier Ultra Male",
      precios: { "10ml": 110000, "5ml": 65000, "3ml": 45000 },
      imagen: "/ultra-male.jpg",
    },
    {
      nombre: "Yves Saint Laurent Y EDP",
      precios: { "10ml": 110000, "5ml": 65000, "3ml": 45000 },
      imagen: "/ysl-y.jpg",
    },
    {
      nombre: "Acqua di Gio Profondo",
      precios: { "10ml": 120000, "5ml": 70000, "3ml": 45000 },
      imagen: "/adg-profondo.jpg",
    },
    {
      nombre: "Layton Parfums de Marly",
      precios: { "10ml": 200000, "5ml": 100000, "3ml": 70000 },
      imagen: "/layton.jpg",
    },
    {
      nombre: "Lattafa Honor & Glory",
      precios: { "10ml": 60000, "5ml": 40000, "3ml": 30000 },
      imagen: "/honor-glory.jpg",
    },
    {
      nombre: "Rasasi Hawas Ice",
      precios: { "10ml": 75000, "5ml": 45000, "3ml": 30000 },
      imagen: "/hawas-ice.jpg",
    },
  ];

  return (
    <main className="min-h-screen text-white bg-gradient-to-br from-black via-slate-900 to-blue-900">
      {/* HERO */}
      <section className="text-center mb-24">
        <h1 className="text-4xl font-bold mb-4">Decantopia PY</h1>
        <p className="text-gray-400 mb-6">
          Tu fragancia favorita, en versión decant
        </p>

        <a
          href="https://wa.me/595982110703"
          target="_blank"
          className="inline-block bg-green-500 hover:bg-green-600 text-black font-semibold px-8 py-3 rounded-xl mb-4"
        >
          Comprar por WhatsApp
        </a>

        <div className="mt-6 text-sm text-gray-400">
          Envíos a todo Paraguay · 100% originales · Transferencia / efectivo
        </div>

        <div className="mt-2">
          Instagram:{" "}
          <a
            href="https://instagram.com/decantopiapy"
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            @decantopiapy
          </a>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section id="catalogo" className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          Catálogo
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {productos.map((p) => (
            <div
              key={p.nombre}
              className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800"
            >
              <img
                src={p.imagen}
                alt={p.nombre}
                className="w-full h-64 object-contain mb-4"
              />

              <h3 className="text-lg font-semibold mb-3">{p.nombre}</h3>

              <ul className="text-sm text-gray-300 mb-4">
                {Object.entries(p.precios).map(([ml, precio]) => (
                  <li key={ml}>
                    {ml} — {precio.toLocaleString()} Gs
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/595982110703?text=Hola,%20quiero%20el%20${encodeURIComponent(
                  p.nombre
                )}`}
                target="_blank"
                className="block text-center bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded-xl"
              >
                Pedir por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
