import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import produits from "./data/produit";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Section titre="Nos produits">
          <ProductList produits={produits} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;