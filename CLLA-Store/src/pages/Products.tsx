import { useState } from "react";
import { Link } from "react-router-dom";
import { formatPrice, type CartProduct } from "../store/cart";

const products: (CartProduct & { image: string; illustration?: boolean })[] = [
  { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", priceInCents: 799900, image: "IPhone 16 Pro MAX.jpg" },
  { id: "galaxy-s24-plus", name: "Galaxy S24+", priceInCents: 399900, image: "galaxy-s24-plus.jpg" },
  { id: "galaxy-s25-plus", name: "Galaxy S25+", priceInCents: 499900, image: "galaxy-s25-plus.webp" },
  { id: "iphone-15", name: "iPhone 15", priceInCents: 349900, image: "IPhone 15.jpg" },
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", priceInCents: 619900, image: "IPhone 15 Pro MAX.jpg" },
  { id: "iphone-16", name: "iPhone 16", priceInCents: 449900, image: "iphone-16-ilustracao.svg", illustration: true },
];

export default function Products({ onAdd }: { onAdd: (product: CartProduct) => void }) {
  const [feedback, setFeedback] = useState("");
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-2">Produtos em destaque</h1>
      <p className="mb-2 text-sm text-slate-600">Catálogo demonstrativo com preços fictícios.</p>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4">
        <p role="status" className="min-h-6 text-sm text-green-800">{feedback}</p>
        <Link to="/cart" className="text-sm font-semibold underline">Ver carrinho</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => {
          const { id, name, image, illustration, priceInCents } = product;
          return (
            <div key={id} className="bg-white border rounded-lg shadow hover:shadow-md transition p-4">
              <figure className="mb-4">
                <img
                  className="h-40 w-full rounded bg-slate-100 object-contain"
                  src={`${import.meta.env.BASE_URL}${encodeURI(image)}`}
                  alt={illustration ? `Ilustração do ${name}` : name}
                />
                {illustration && <figcaption className="mt-1 text-xs text-slate-600">Imagem ilustrativa</figcaption>}
              </figure>
              <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
              <p className="mb-3 text-slate-700">{formatPrice(priceInCents)}</p>
              <button type="button" aria-label={`Adicionar ${name} ao carrinho`}
                onClick={() => { onAdd(product); setFeedback(`${name} adicionado ao carrinho.`); }}
                className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition">
                Adicionar ao carrinho
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
