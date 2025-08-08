CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
);

INSERT INTO users (name) VALUES
('Ahmed'), ('Neymar'), ('Ronaldo');

INSERT INTO products (name) VALUES
('T-Shirt'), ('Mug'), ('Cap');
