# Jurnal utilizare AI - Etapa 9

Am folosit AI-ul (Gemini) pentru a înlocui `json-server` cu un backend propriu în Node.js și Express:
- Am creat structura proiectului în folderul `backend/` (`package.json` cu `"type": "module"`, `.gitignore`, `.env.example`).
- Am implementat validarea pe server în `backend/src/validation.js` (cu lista albă de câmpuri, categoriile din `constants.js` și `parseId`).
- Am scris cele 5 rute REST (`GET`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id`) în `backend/src/routes/comenzi.js`, cu datele stocate temporar în memorie și codurile HTTP corecte (200, 201, 204, 400, 404).
- Am configurat middleware-urile (`cors`, `express.json()`), ruta `/health`, ruta de 404 și tratarea centralizată a erorilor în `backend/src/app.js`, separat de pornirea serverului din `backend/src/server.js`.
- Am actualizat `frontend/src/api.js` pentru a citi și afișa mesajul `body.error` trimis de server.
- Am eliminat complet `json-server` din `frontend/` (`db.json` șters, scriptul `api` și dependența scoase din `frontend/package.json`, `package-lock.json` actualizat cu `npm install`).