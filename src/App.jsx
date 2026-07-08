import { useState } from "react";
import React, { lazy, Suspense } from "react";

import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";

const CheckoutModal = lazy(() => import("./components/CheckoutModal"));

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="app">
      <Header cartCount={cartCount} />

      <ProductGrid setCartCount={setCartCount} />

      <button onClick={() => setOpenModal(true)}>Proceed to Checkout</button>

      <Suspense fallback={<h2>Loading Checkout...</h2>}>
        {openModal && <CheckoutModal closeModal={() => setOpenModal(false)} />}
      </Suspense>
    </div>
  );
}

export default App;
