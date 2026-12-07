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

-- Date inițiale pentru testare
INSERT INTO categorii (id, nume) VALUES 
(1, 'Mâncare Caldă'), 
(2, 'Dulciuri'), 
(3, 'Răcoritoare');

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@byteandbite.local', 'not-set-until-s11');

INSERT INTO comenzi (user_id, categorie_id, titlu, inPreparare, eticheta) VALUES
(1, 1, 'Pizza Margherita', TRUE, 'fel-principal'),
(1, 2, 'Tiramisu', FALSE, 'desert'),
(1, 3, 'Limonadă cu mentă', TRUE, 'bautura'),
(1, NULL, 'Comandă fără categorie', TRUE, 'fel-principal');