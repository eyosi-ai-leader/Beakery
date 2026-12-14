import { BasketProvider } from "features/basket/BasketContext";
import BasketButton from "features/basket/BasketButton";
import Navbar from "components/layout/Navbar";
import Footer from "components/layout/Footer";
import ScrollToTop from "components/layout/ScrollToTop";
import AppRoutes from "routes/AppRoutes";

export default function App() {
  return (
    <BasketProvider>
      <ScrollToTop />
      <Navbar />
      <main className="wrap">
        <AppRoutes />
      </main>
      <Footer />
      <BasketButton />
    </BasketProvider>
  );
}
