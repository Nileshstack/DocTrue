import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;
const app = express();


app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",       
  host: "localhost",
  database: "doctrue_db", 
  password: "Aa123456",  
  port: 5432,
});

app.post("/api/form", async (req, res) => {
  const { name, contact, email } = req.body;

  try {
    await pool.query(
      "INSERT INTO contacts (name, contact, email) VALUES ($1, $2, $3)",
      [name, contact, email]
    );
    res.status(200).json({ message: "Data saved successfully." });
  } catch (error) {
    console.error("Database insertion error:", error);
    res.status(500).json({ error: "Failed to save data to the database." });
  }
});


app.get("/api/contact-description", (req, res) => {
  const descriptionText =
    "We provide various ways to connect with us so you can choose the method that works best for you. Our support team is always ready to assist with your questions or concerns.";
  res.json({ description: descriptionText });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
