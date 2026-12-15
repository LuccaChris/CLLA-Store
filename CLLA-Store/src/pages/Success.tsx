import { Link } from "react-router-dom";

export default function Success() {
  return (
    <main className="px-4 text-center py-20">
      <h1 className="text-3xl font-bold text-green-800 mb-2">Simulação concluída</h1>
      <p className="text-gray-600">Nenhum pedido real foi criado e nenhuma cobrança foi feita.</p>
      <Link to="/products" className="mt-5 inline-block underline">Voltar ao catálogo</Link>
    </main>
  );
}
