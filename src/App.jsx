import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CollectionGrid from "./components/CollectionGrid";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-amber-50 text-rose-950">
      <Header />
      <main>
        <HeroSection />
        <CollectionGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
