import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="px-4 py-20 text-center">
      <h1 className="text-4xl font-extrabold mb-4">Bem-vindo à <span className="text-zinc-600">Premium Imports</span></h1>
      
      <p className="text-gray-600">Explore o catálogo e experimente uma compra simulada.</p>
      <Link to="/products" className="mt-6 inline-block rounded bg-black px-5 py-3 font-medium text-white">Explorar catálogo</Link>
    </div>
  )
}