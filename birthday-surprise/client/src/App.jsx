import Hero from "./components/Hero.jsx";
import Gallery from "./components/Gallery.jsx";
import WishesWall from "./components/WishesWall.jsx";

export default function App() {
  return (
    <main>
      <div className="container">
        <Hero name="Mohanapirasad" age={25} />
        <hr className="hairline" />
      </div>

      <Gallery />

      <div className="container">
        <hr className="hairline" />
      </div>

      <WishesWall />

      <footer className="footer">Made with love for your day, Mohanapirasad 🕯️</footer>
    </main>
  );
}
