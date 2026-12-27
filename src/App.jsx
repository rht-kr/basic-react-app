import { useState } from "react";
import Title from "./Title";
import Description from "./Description";
import Calculate from "./Calculate";
import Product from "./Product";
import "./App.css";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    title: "Reusable Component",
    description: "Same <Product /> blueprint rendered multiple times with unique props.",
    price: "₹0 · Open Source",
  },
  {
    id: 2,
    title: "Isolated Local State",
    description: "Each card tracks its own ♥ counter independently via useState.",
    price: "React 19",
  },
  {
    id: 3,
    title: "Instant Vite HMR",
    description: "Sub-second builds and hot module replacement during development.",
    price: "Vite 6",
  },
];

function App() {
  const [heading, setHeading] = useState("Basic React App Playground");
  const [subtitle, setSubtitle] = useState(
    "A hands-on React 19 & Vite starter demonstrating Title, Description, live JSX expressions, isolated state, and reusable Product components."
  );
  const [count, setCount] = useState(0);
  const [cards, setCards] = useState(INITIAL_PRODUCTS);

  const addProductCard = () => {
    const nextNum = cards.length + 1;
    setCards((prev) => [
      ...prev,
      {
        id: nextNum,
        title: `Cloned Card #${nextNum}`,
        description: "Dynamically added instance of the exact same <Product /> component.",
        price: "Props Driven",
      },
    ]);
  };

  return (
    <div className="playground">
      <header className="hero">
        <div className="hero__copy">
          <div className="badge-row">
            <span className="comp-tag comp-tag--sky">&lt;App /&gt;</span>
            <span className="comp-tag comp-tag--purple">&lt;Title /&gt;</span>
            <span className="comp-tag comp-tag--emerald">&lt;Description /&gt;</span>
          </div>
          <Title text={heading} />
          <Description text={subtitle} />
        </div>

        <div className="hero-counter" aria-label="State counter widget">
          <span className="hero-counter__label">useState Counter</span>
          <div className="hero-counter__controls">
            <button type="button" className="btn-sm" onClick={() => setCount((c) => c - 1)} aria-label="Decrement">
              −
            </button>
            <strong>{count}</strong>
            <button type="button" className="btn-sm" onClick={() => setCount((c) => c + 1)} aria-label="Increment">
              +
            </button>
          </div>
          <button type="button" className="btn-sm" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </header>

      <section className="panel" aria-label="Live Title and Description props editor">
        <div className="panel__head">
          <div>
            <h2>Live Props Editor</h2>
            <p className="panel__sub">Edit the text below to update <code>&lt;Title /&gt;</code> and <code>&lt;Description /&gt;</code> above in real time.</p>
          </div>
          <span className="comp-tag comp-tag--sky">Props → UI</span>
        </div>
        <div className="edit-grid">
          <label className="field">
            Title prop
            <input type="text" value={heading} onChange={(e) => setHeading(e.target.value)} />
          </label>
          <label className="field">
            Description prop
            <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </label>
        </div>
      </section>

      <Calculate />

      <section className="panel" aria-label="Reusable Product components">
        <div className="panel__head">
          <div>
            <h2>Reusable Component Instances</h2>
            <p className="panel__sub">Click ♥ on any card to verify independent component state, or clone a new instance.</p>
          </div>
          <button type="button" className="btn-sm" onClick={addProductCard}>
            + Add &lt;Product /&gt;
          </button>
        </div>

        <div className="product-grid">
          {cards.map((card, index) => (
            <Product
              key={card.id}
              index={index + 1}
              title={card.title}
              description={card.description}
              price={card.price}
            />
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>
          Built with React 19 &amp; Vite by{" "}
          <a href="https://professional-portfolio-one-mauve.vercel.app" target="_blank" rel="noreferrer">
            Rohit Kumar
          </a>
        </p>
        <p>
          <a href="https://github.com/rht-kr/basic-react-app" target="_blank" rel="noreferrer">
            View Source on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
