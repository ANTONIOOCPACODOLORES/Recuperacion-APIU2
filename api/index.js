const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const { QUESTIONS, PROFILES, calcular } = require("../profiles");

const app = express();
app.use(cors());
app.use(express.json());

// OJO: en Vercel (serverless) esta memoria NO es confiable entre peticiones.
// Sirve solo para pruebas. Para guardar de verdad usa una base de datos externa.
const resultados = new Map();

function validarRespuestas(r) {
  if (!Array.isArray(r) || r.length !== 18) return "answers debe ser un arreglo de 18 valores";
  if (!r.every(n => Number.isInteger(n) && n >= 1 && n <= 5)) return "Cada respuesta debe ser un entero de 1 a 5";
  return null;
}

app.get("/", (_req, res) => res.json({ ok: true, servicio: "ADN del Jugador API" }));
app.get("/health", (_req, res) => res.send("ok"));

app.get("/api/questions", (_req, res) => {
  res.json(QUESTIONS.map((texto, i) => ({ id: i + 1, texto })));
});

app.get("/api/profiles", (_req, res) => {
  res.json(Object.entries(PROFILES).map(([id, p]) => ({ id, ...p })));
});

app.post("/api/calculate", (req, res) => {
  const { answers } = req.body || {};
  const error = validarRespuestas(answers);
  if (error) return res.status(400).json({ error });
  res.json(calcular(answers));
});

app.post("/api/results", (req, res) => {
  const { name, answers } = req.body || {};
  if (!name || typeof name !== "string" || !name.trim())
    return res.status(400).json({ error: "name es requerido" });
  const error = validarRespuestas(answers);
  if (error) return res.status(400).json({ error });

  const registro = {
    id: crypto.randomUUID(),
    name: name.trim().slice(0, 100),
    answers,
    ...calcular(answers),
    createdAt: new Date().toISOString()
  };
  resultados.set(registro.id, registro);
  res.status(201).json(registro);
});

app.get("/api/results", (_req, res) => res.json([...resultados.values()]));

app.get("/api/results/:id", (req, res) => {
  const r = resultados.get(req.params.id);
  if (!r) return res.status(404).json({ error: "No encontrado" });
  res.json(r);
});

app.use((_req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

// Local: node api/index.js  |  Vercel: usa el export
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`API escuchando en puerto ${PORT}`));
}

module.exports = app;
