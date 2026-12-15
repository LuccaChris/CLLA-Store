const products = [
  { name: "iPhone 16 Pro Max", image: "IPhone 16 Pro MAX.jpg" },
  { name: "Galaxy S24+", image: "galaxy-s24-plus.jpg" },
  { name: "Galaxy S25+", image: "galaxy-s25-plus.webp" },
  { name: "iPhone 15", image: "IPhone 15.jpg" },
  { name: "iPhone 15 Pro Max", image: "IPhone 15 Pro MAX.jpg" },
  { name: "iPhone 16", image: "iphone-16-ilustracao.svg", illustration: true },
];

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">Produtos em destaque</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(({ name, image, illustration }) => (
          <div key={name} className="bg-white border rounded-lg shadow hover:shadow-md transition p-4">
            <figure className="mb-4">
              <img
                className="h-40 w-full rounded bg-slate-100 object-contain"
                src={`${import.meta.env.BASE_URL}${encodeURI(image)}`}
                alt={illustration ? `Ilustração do ${name}` : name}
              />
              {illustration && <figcaption className="mt-1 text-xs text-slate-600">Imagem ilustrativa</figcaption>}
            </figure>
            <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
            <p className="text-sm text-slate-600 mb-2">Descrição {name}.</p>
            <button className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition">Adicionar ao carrinho</button>
          </div>
        ))}
      </div>
    </div>
  );
}
