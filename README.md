# ADN del Jugador API (Vercel)

## Deploy
1. Sube esta carpeta a GitHub (sin node_modules).
2. vercel.com -> Add New -> Project -> importa el repo.
3. Framework Preset: Other. No cambies nada mas -> Deploy.
(O con CLI: `npm i -g vercel` y `vercel --prod` dentro de la carpeta.)

URL final: https://TU-PROYECTO.vercel.app

## Endpoints
GET  /health
GET  /api/questions
GET  /api/profiles
POST /api/calculate   {"answers":[18 numeros 1-5]}
POST /api/results     {"name":"Ricardo","answers":[...]}  (memoria, no persistente en Vercel)
GET  /api/results
GET  /api/results/:id

## Prueba
curl -X POST https://TU-PROYECTO.vercel.app/api/calculate \
  -H "Content-Type: application/json" \
  -d '{"answers":[4,5,5,5,2,4,4,5,3,4,3,5,4,5,5,3,4,5]}'
