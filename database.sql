-- MySQL dump para la base de datos blogdb
-- Estructura de tablas para el proyecto API Blog

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS `blogdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `blogdb`;

-- Tabla: authors
-- Almacena información de los autores del blog
DROP TABLE IF EXISTS `authors`;
CREATE TABLE `authors` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `imagen` VARCHAR(500) DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: posts
-- Almacena los posts del blog con referencia al autor
DROP TABLE IF EXISTS `posts`;
CREATE TABLE `posts` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `titulo` VARCHAR(255) NOT NULL,
  `descripcion` TEXT NOT NULL,
  `fecha_creacion` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `categoria` VARCHAR(100) NOT NULL,
  `author_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`author_id`) REFERENCES `authors` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de ejemplo (opcional)
-- Descomentar para insertar datos de prueba

-- INSERT INTO `authors` (`nombre`, `email`, `imagen`) VALUES
-- ('Juan Pérez', 'juan@example.com', 'https://example.com/juan.jpg'),
-- ('María García', 'maria@example.com', 'https://example.com/maria.jpg');

-- INSERT INTO `posts` (`titulo`, `descripcion`, `categoria`, `author_id`) VALUES
-- ('Introducción a Node.js', 'Node.js es un entorno de ejecución para JavaScript', 'Tecnología', 1),
-- ('Bases de datos relacionales', 'MySQL es uno de los sistemas más populares', 'Bases de datos', 2),
-- ('Express Framework', 'Express facilita la creación de APIs REST', 'Tecnología', 1);
