import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [rates, setRates] = useState({});
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("UZS");
  const [a1, setA1] = useState("");
  const [a2, setA2] = useState("");

  useEffect(() => {
    fetch("https://cbu.uz/oz/arkhiv-kursov-valyut/json/")
      .then((r) => r.json())
      .then((d) => {
        const need = ["USD", "UZS", "JPY", "GBP", "KZT", "EUR"];
        let o = { UZS: 1 };
        d.forEach((i) => {
          if (need.includes(i.Ccy)) o[i.Ccy] = +i.Rate;
        });
        setRates(o);
      });
  }, []);

  const calc = (val, f, t) => ((val * rates[f]) / rates[t]).toFixed(2);

  const onA1 = (v) => {
    setA1(v);
    if (!v) return setA2("");
    setA2(calc(v, from, to));
  };

  const onA2 = (v) => {
    setA2(v);
    if (!v) return setA1("");
    setA1(calc(v, to, from));
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setA1(a2);
    setA2(a1);
  };

  return (
    <>
    <div className="card">
      <h1>Valyuta Konvertor</h1>

      <div className="row">
        <input type="number" value={a1} onChange={(e) => onA1(e.target.value)} />
        <select value={from} onChange={(e) => onA1(a1) || setFrom(e.target.value)}>
          <option>USD</option><option>UZS</option><option>JPY</option>
          <option>GBP</option><option>KZT</option><option>EUR</option>
        </select>
      </div>

      <button className="swap" onClick={swap}>⇅</button>

      <div className="row">
        <input type="number" value={a2} onChange={(e) => onA2(e.target.value)} />
        <select value={to} onChange={(e) => onA2(a2) || setTo(e.target.value)}>
          <option>USD</option><option>UZS</option><option>JPY</option>
          <option>GBP</option><option>KZT</option><option>EUR</option>
        </select>
      </div>
    </div>
    </>
  );
}

export default App;