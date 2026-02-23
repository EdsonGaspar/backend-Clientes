CREATE DATABAE IF NOT EXISTS BANCO;

USE BANCO;

CREATE TABLE IF NOT EXISTS cliente(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    telefone VARCHAR(25) NOT NULL UNIQUE,
    endereco VARCHAR(255) NOT NULL
);

DELIMITER //

CREATE PROCEDURE inserirCliente(
    IN p_nome VARCHAR(255),
    IN p_email VARCHAR(255),
    IN p_telefone VARCHAR(25),
    IN p_endereco VARCHAR(255),
)
BEGIN
INSERT INTO cliente(nome, email, telefone, endereco) VALUES (p_nome, p_email, p_telefone, p_endereco);
END //

DELIMITER;

DELIMITER //

CREATE PROCEDURE consulteCliente(
    IN p_nome VARCHAR (255),
)

BEGIN
SELECT * FROM cliente WHERE nome LIKE CONCAT('%', p_nome, '%');
END //

DELIMITER;

DELIMITER //
CREATE PROCEDURE actualizarCliente(
    IN p_id INT,
    IN p_nome VARCHAR(255),
    IN p_email VARCHAR(255),
    IN p_telefone VARCHAR(25),
    IN p_endereco VARCHAR(255),
)

BEGIN
UPDATE cliente 
SET nome=p_nome, email=p_email, telefone=p_telefone, endereco=p_endereco
WHERE id = p_id;
END //

DELIMITER;

DELIMITER //

CREATE PROCEDURE deletarCliente(
    IN p_id INT,
)

BEGIN 
    DELETE FROM cliente WHERE id = p_id;
END //

DELIMITER ;