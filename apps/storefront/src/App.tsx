import "./index.css";

import StoreHeader from "./components/layout/StoreHeader";
import StoreFooter from "./components/layout/StoreFooter";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="min-h-screen w-full bg-white">
      <StoreHeader />

      <main className="w-full">
        <HomePage />
      </main>

      <StoreFooter />
    </div>
  );
}

export default App;
