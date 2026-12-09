
import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import ProductSelectionPage from "./pages/ProductSelectionPage";

function App() {
  const [showProducts, setShowProducts] = useState(false);

  return (
    <>
      {showProducts ? (
        <ProductSelectionPage
          onBack={() => setShowProducts(false)}
        />
      ) : (
        <LandingPage
          onGetStarted={() => setShowProducts(true)}
        />
      )}
    </>
  );
}

export default App;
