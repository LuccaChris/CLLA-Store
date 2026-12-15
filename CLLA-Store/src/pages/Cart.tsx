import { Link } from "react-router-dom";
import { cartTotal, formatPrice, type CartItem } from "../store/cart";

type Props = {
  items: CartItem[];
  onChange: (id: string, quantity: number) => void;
};

export default function Cart({ items, onChange }: Props) {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Seu carrinho</h1>
      {items.length === 0 ? (
        <>
          <p className="text-gray-600">Você ainda não adicionou produtos.</p>
          <Link to="/products" className="mt-4 inline-block underline">Ver produtos</Link>
        </>
      ) : (
        <>
          <ul className="divide-y rounded border border-slate-200 bg-white">
            {items.map(({ id, name, priceInCents, quantity }) => (
              <li key={id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
                <div>
                  <h2 className="font-semibold">{name}</h2>
                  <p className="text-sm text-slate-600">{formatPrice(priceInCents)} por unidade</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="size-11 rounded border" aria-label={`Diminuir quantidade de ${name}`}
                    onClick={() => onChange(id, quantity - 1)}>−</button>
                  <span className="min-w-6 text-center" aria-label={`Quantidade de ${name}: ${quantity}`}>{quantity}</span>
                  <button type="button" className="size-11 rounded border" aria-label={`Aumentar quantidade de ${name}`}
                    onClick={() => onChange(id, quantity + 1)}>+</button>
                  <button type="button" className="min-h-11 px-2 text-sm text-red-800 underline" aria-label={`Remover ${name}`}
                    onClick={() => onChange(id, 0)}>Remover</button>
                </div>
                <p className="font-semibold">{formatPrice(priceInCents * quantity)}</p>
              </li>
            ))}
          </ul>
          <p className="my-4 text-lg font-semibold" role="status">Total simulado: {formatPrice(cartTotal(items))}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/checkout" className="rounded bg-black px-4 py-3 text-white">Revisar pedido simulado</Link>
            <Link to="/products" className="underline">Continuar explorando</Link>
          </div>
        </>
      )}
    </main>
  );
}
