# Jurnal utilizare AI - Etapa 10

Am folosit AI-ul (Gemini) pentru a integra baza de date MariaDB și persistența datelor:
- Configurat `docker-compose.yml` (baza MariaDB 11.4 pe portul 3306), variabilele de mediu și volumul `db_data` pentru persistență.
- Scris schema SQL în `database/schema.sql` cu tabelele `users`, `categorii` și `comenzi` (chei primare, chei străine cu `ON DELETE CASCADE` / `SET NULL`, `ENUM`, `BOOLEAN` și date inițiale).
- Conectat backend-ul la baza de date folosind `mysql2/promise` (pool de conexiuni în `backend/src/db.js`), încărcarea variabilelor din `.env` cu `dotenv` și verificarea conexiunii la pornire (`SELECT 1`).
- Rescris rutele REST din `backend/src/routes/comenzi.js` folosind interogări parametrizate cu `?` și `LEFT JOIN` pentru preluarea numelui categoriei.
- Adăugat ruta `GET /categorii` în `backend/src/routes/categorii.js` și tratarea erorii `ER_NO_REFERENCED_ROW_2` în `app.js` (status 400).
- Actualizat frontend-ul: adăugat `fetchCategorii` în `api.js`, refolosit `ComandaForm.jsx` pentru adăugare și editare (cu select de categorii și bifă de status), afișat categoria pe `ComandaCard.jsx`, și rescris `ComandaDetaliuPage.jsx` pentru a permite editarea (PATCH) și ștergerea (DELETE) comenzilor.