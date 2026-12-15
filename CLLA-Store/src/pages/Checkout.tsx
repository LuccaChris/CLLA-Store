import { Link } from "react-router-dom";
import { cartTotal, formatPrice, type CartItem } from "../store/cart";

export default function Checkout({ items, onConfirm }: { items: CartItem[]; onConfirm: () => void }) {
  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Revisar pedido simulado</h1>
      <p className="mb-5 rounded bg-amber-50 p-3 text-sm text-amber-900">
        Esta é uma demonstração. Nenhum pedido será enviado e não haverá cobrança.
      </p>
      <ul className="mb-4 divide-y border-y border-slate-200">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 py-3">
            <span>{item.quantity} × {item.name}</span>
            <span className="shrink-0">{formatPrice(item.priceInCents * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mb-5 font-semibold">Total simulado: {formatPrice(cartTotal(items))}</p>
      <button type="button" className="w-full bg-black text-white py-3 rounded"
        onClick={onConfirm}>
        Concluir simulação
      </button>
      <Link to="/cart" className="mt-4 inline-block underline">Voltar ao carrinho</Link>
    </main>
  );
}
