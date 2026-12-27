import { useState } from "react";

function Calculate() {
  const [a, setA] = useState(8);
  const [b, setB] = useState(2);
  const [fName, setFName] = useState("Rohit");
  const [lName, setLName] = useState("Kumar");

  const fullName = `${fName} ${lName}`.trim() || "Developer";
  const safeDiv = b === 0 ? "∞" : Number((a / b).toFixed(2));
  const safeMod = b === 0 ? "—" : a % b;

  const operations = [
    { label: `{${a} + ${b}}`, value: a + b },
    { label: `{${a} - ${b}}`, value: a - b },
    { label: `{${a} * ${b}}`, value: a * b },
    { label: `{${a} / ${b}}`, value: safeDiv },
    { label: `{${a} % ${b}}`, value: safeMod },
  ];

  return (
    <section className="panel" aria-label="JSX Expressions and String Methods">
      <div className="panel__head">
        <div>
          <h2>JSX Expressions &amp; String Lab</h2>
          <p className="panel__sub">
            Change the numbers or name below — every JSX curly-brace expression updates live.
          </p>
        </div>
        <span className="comp-tag comp-tag--emerald">&lt;Calculate /&gt;</span>
      </div>

      <div className="calc-inputs">
        <label className="field">
          Number A
          <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label className="field">
          Number B
          <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
        <label className="field">
          First Name
          <input type="text" value={fName} onChange={(e) => setFName(e.target.value)} />
        </label>
        <label className="field">
          Last Name
          <input type="text" value={lName} onChange={(e) => setLName(e.target.value)} />
        </label>
      </div>

      <div className="calc-grid">
        {operations.map((op) => (
          <div className="expr-card" key={op.label}>
            <span className="expr-card__code">{op.label}</span>
            <strong className="expr-card__val">{op.value}</strong>
          </div>
        ))}
      </div>

      <div className="string-grid">
        <div className="string-card">
          <span className="string-card__label">{"{fName + ' ' + lName}"}</span>
          <span className="string-card__val">Hi {fullName}</span>
        </div>
        <div className="string-card">
          <span className="string-card__label">{"{fullName.toUpperCase()}"}</span>
          <span className="string-card__val">HI {fullName.toUpperCase()}</span>
        </div>
        <div className="string-card">
          <span className="string-card__label">{"{fullName.toLowerCase()}"}</span>
          <span className="string-card__val">hi {fullName.toLowerCase()}</span>
        </div>
      </div>
    </section>
  );
}

export default Calculate;
