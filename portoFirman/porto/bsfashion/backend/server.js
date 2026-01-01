import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import midtransClient from "midtrans-client";
import { db } from "./db.js";
import { verifyAdmin } from "./auth.js";
import { upload, uploadImage } from "./upload.js";

const app = express();
app.use(cors());
app.use(express.json());

/* LOGIN */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM admins WHERE username=?", [username], (err, data) => {
    if (data.length === 0) return res.json("Not found");

    if (!bcrypt.compareSync(password, data[0].password))
      return res.json("Wrong password");

    const token = jwt.sign({ role: "admin" }, "SECRETKEY");
    res.json({ token });
  });
});

/* CRUD PRODUCT */
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, data) => res.json(data));
});

app.post("/products", verifyAdmin, upload.single("image"), async (req, res) => {
  const imageUrl = await uploadImage(req.file);
  const { name, price } = req.body;

  db.query(
    "INSERT INTO products (name, price, image) VALUES (?,?,?)",
    [name, price, imageUrl],
    () => res.json("Product added")
  );
});

app.delete("/products/:id", verifyAdmin, (req, res) => {
  db.query("DELETE FROM products WHERE id=?", [req.params.id],
    () => res.json("Deleted"));
});

/* PAYMENT MIDTRANS */
const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: "MIDTRANS_SERVER_KEY"
});

app.post("/payment", async (req, res) => {
  const { total } = req.body;

  const transaction = await snap.createTransaction({
    transaction_details: {
      order_id: "ORDER-" + Date.now(),
      gross_amount: total
    }
  });

  res.json({ token: transaction.token });
});

app.listen(3000, () => console.log("SERVER READY"));
