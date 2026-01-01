import { useState } from "react";

export default function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const submit = async () => {
    if (!name || !price || !image) {
      alert("Lengkapi semua field");
      return;
    }

    const fd = new FormData();
    fd.append("name", name);
    fd.append("price", price);
    fd.append("image", image);

    await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token")
      },
      body: fd
    });

    alert("Produk ditambahkan");
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      <input placeholder="Nama Produk" onChange={e => setName(e.target.value)} />
      <input placeholder="Harga" type="number" onChange={e => setPrice(e.target.value)} />
      <input type="file" onChange={e => setImage(e.target.files[0])} />

      <button onClick={submit}>Tambah</button>
    </div>
  );
}
