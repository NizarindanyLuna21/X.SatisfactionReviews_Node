CREATE DATABASE IF NOT EXISTS rateflow;
USE rateflow;

CREATE TABLE `encuestas_satisfaccion` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `correo` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `calificacion` tinyint NOT NULL DEFAULT '5',
  `comentarios` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `codigo_kiwi` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'KW-2027',
  PRIMARY KEY (`id`),
  CONSTRAINT `chk_calificacion` CHECK ((`calificacion` between 1 and 5))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
