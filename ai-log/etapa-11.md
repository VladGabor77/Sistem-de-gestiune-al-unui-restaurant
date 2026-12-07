# Jurnal utilizare AI - Etapa 11

Am folosit AI-ul (Gemini) pentru implementarea sistemului complet de autentificare (JWT) și securizare a datelor:
- Adăugat dependențele `bcryptjs` și `jsonwebtoken` în backend, configurat `JWT_SECRET` și `JWT_EXPIRES_IN` în fișierele de mediu (`.env` / `.env.example`) și adăugat verificarea obligatorie la pornirea serverului în `server.js`.
- Actualizat `database/schema.sql` cu utilizatori demo (Ana și Bogdan) având parole criptate cu hash bcrypt (`parola123`) și reinițializat containerul MariaDB (`docker compose down -v`).
- Implementat `backend/src/routes/auth.js` cu rutele `/register`, `/login` și `/me`, asigurând mesaje de eroare generice la autentificare pentru securitate și tratarea erorilor `ER_DUP_ENTRY` (409 Conflict).
- Creeat middleware-ul `backend/src/middleware/auth.js` pentru verificarea antetului `Authorization: Bearer <token>` și protejarea rutei `/comenzi` în `app.js`.
- Aplicat regula de proprietate în `backend/src/routes/comenzi.js`: eliminat `DEMO_USER_ID` și filtrat toate interogările SQL (GET, POST, PATCH, DELETE) exclusiv după `req.user.id`.
- Implementat pe frontend `AuthContext.jsx` și `useAuth` pentru starea globală a utilizatorului, `ProtectedRoute.jsx` pentru restricționarea paginilor private, paginile `LoginPage.jsx` și `RegisterPage.jsx` (cu validare și redirecționare dinamică), `api.js` (cu atașarea automată a token-ului) și butonul de deconectare în `Layout.jsx`.