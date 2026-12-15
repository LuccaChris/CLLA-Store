import { useState } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import { addItem, setQuantity, type CartItem, type CartProduct } from "./store/cart";

function App() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [simulationDone, setSimulationDone] = useState(false);

  function addToCart(product: CartProduct) {
    setItems((current) => addItem(current, product));
    setSimulationDone(false);
  }

  function confirmSimulation() {
    if (!items.length) return;
    setItems([]);
    setSimulationDone(true);
  }

  return (
    <>
      <Navbar cartCount={items.reduce((sum, item) => sum + item.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products onAdd={addToCart} />} />
        <Route path="/cart" element={<Cart items={items}
          onChange={(id, quantity) => setItems((current) => setQuantity(current, id, quantity))} />} />
        <Route path="/checkout" element={items.length
          ? <Checkout items={items} onConfirm={confirmSimulation} />
          : <Navigate to={simulationDone ? "/success" : "/cart"} replace />} />
        <Route path="/success" element={simulationDone ? <Success /> : <Navigate to="/cart" replace />} />
      </Routes>
    </>
  );
}

export default App;
