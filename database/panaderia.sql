-- Base de datos para la Panadería
CREATE DATABASE IF NOT EXISTS panaderia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE panaderia_db;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'cliente') NOT NULL DEFAULT 'cliente',
  nombre_completo VARCHAR(100),
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de tipos de producto
CREATE TABLE IF NOT EXISTS tipos_producto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  descripcion TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10, 2) NOT NULL,
  tipo_id INT NOT NULL,
  imagen_url VARCHAR(255),
  stock INT DEFAULT 0,
  disponible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (tipo_id) REFERENCES tipos_producto(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar usuarios de ejemplo
INSERT INTO usuarios (username, password, role, nombre_completo, email) VALUES
('admin', 'admin123', 'admin', 'Administrador Principal', 'admin@panaderia.com'),
('cliente', 'cliente123', 'cliente', 'Cliente Ejemplo', 'cliente@panaderia.com');

-- Insertar tipos de producto
INSERT INTO tipos_producto (nombre, descripcion) VALUES
('Pan', 'Panes artesanales horneados diariamente'),
('Bollería', 'Productos de bollería y repostería ligera'),
('Pasteles', 'Pasteles y tartas para ocasiones especiales'),
('Galletas', 'Galletas caseras de diversos sabores'),
('Empanadas', 'Empanadas saladas y dulces');

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, tipo_id, imagen_url, stock, disponible) VALUES
('Pan Francés', 'Crujiente por fuera, suave por dentro. Perfecto para cualquier comida.', 2.50, 1, '/french-bread.png', 50, TRUE),
('Croissant', 'Hojaldre mantequilloso y dorado, ideal para el desayuno.', 3.00, 2, '/golden-croissant.png', 30, TRUE),
('Pastel de Chocolate', 'Rico chocolate con crema. Perfecto para celebraciones.', 25.00, 3, '/decadent-chocolate-cake.png', 10, TRUE),
('Pan Integral', 'Saludable y nutritivo, elaborado con granos enteros.', 3.50, 1, '/whole-wheat-bread.png', 40, TRUE),
('Galletas de Avena', 'Crujientes y deliciosas, con avena y pasas.', 5.00, 4, '/oatmeal-cookies.png', 60, TRUE),
('Tarta de Frutas', 'Frutas frescas de temporada sobre una deliciosa base.', 28.00, 3, '/colorful-fruit-tart.png', 8, TRUE),
('Pan de Ajo', 'Pan crujiente con mantequilla de ajo y perejil.', 4.00, 1, '/placeholder.svg?height=300&width=400', 35, TRUE),
('Donas Glaseadas', 'Suaves donas con glaseado dulce de colores.', 1.50, 2, '/placeholder.svg?height=300&width=400', 45, TRUE);
