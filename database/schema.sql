SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS byteandbite
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE byteandbite;

DROP TABLE IF EXISTS comenzi;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    parola_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE comenzi (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    categorie_id INT UNSIGNED NULL,
    titlu VARCHAR(100) NOT NULL,
    inPreparare BOOLEAN NOT NULL DEFAULT TRUE,
    eticheta ENUM('fel-principal', 'desert', 'bautura') NOT NULL DEFAULT 'fel-principal',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_comenzi_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_comenzi_categorie
        FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
    INDEX idx_comenzi_user (user_id)
);
INSERT INTO categorii (id, nume) VALUES
(1, 'Aperitive & Gustări'),
(2, 'Ciorbe & Supe'),
(3, 'Feluri Principale & Grătar'),
(4, 'Pizza & Paste'),
(5, 'Deserturi'),
(6, 'Băuturi Calde'),
(7, 'Răcoritoare & Cocktailuri');

-- Utilizatori demo (parola: parola123)
INSERT INTO users (id, nume, email, parola_hash) VALUES
(1, 'Ana Demo', 'ana@byteandbite.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
(2, 'Bogdan Demo', 'bogdan@byteandbite.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Comenzi demo relevante
INSERT INTO comenzi (user_id, categorie_id, titlu, inPreparare, eticheta) VALUES
(1, 4, 'Pizza Margherita extra mozzarella', TRUE, 'fel-principal'),
(1, 5, 'Tiramisu cu vanilie', FALSE, 'desert'),
(1, 6, 'Ciocolată caldă cu frișcă', TRUE, 'bautura'),
(1, 7, 'Limonadă cu mentă și miere', FALSE, 'bautura'),
(2, 3, 'Burger Gourmet cu cartofi', TRUE, 'fel-principal');