const express = require('express');
const useRoute = require('./routes/userRoutes')
const cors = require("cors")


const app = express()
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json())

app.use('/api', useRoute)


// Route login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length > 0) {
      res.json({ success: true, message: "Connexion réussie ✅", user: rows[0] });
    } else {
      res.status(401).json({ success: false, message: "Email ou mot de passe incorrect ❌" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

app.listen(5001, () => {
  console.log("Serveur backend lancé sur http://localhost:5001");
});