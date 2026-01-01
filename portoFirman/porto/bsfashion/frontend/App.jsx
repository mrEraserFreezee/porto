import { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then(res => res.json())
      .then(setProducts)
      .catch(err => console.error("Gagal load produk:", err));
  }, []);

  const pay = async (price) => {
    const res = await fetch("http://localhost:3000/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ total: price })
    });

    const data = await res.json();

    if (!window.snap) {
      alert("Midtrans belum siap");
      return;
    }

    window.snap.pay(data.token);
  };

  return (
    <div>
      <h1>BS Fashion</h1>

      {products.map(p => (
        <div key={p.id}>
          <img src={p.image} width="150" />
          <h3>{p.name}</h3>
          <p>Rp {p.price}</p>
          <button onClick={() => pay(p.price)}>Beli</button>
        </div>
      ))}
    </div>
  );
}
