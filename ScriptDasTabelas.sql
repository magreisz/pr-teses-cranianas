USE dados25;

DROP TABLE IF EXISTS livros;
DROP TABLE IF EXISTS IMOVEL;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS automoveis;
DROP TABLE IF EXISTS autores;
DROP TABLE IF EXISTS CARRETOR;

CREATE TABLE autores (
aut_codigo int NOT NULL AUTO_INCREMENT,
aut_ativoinativo char(1) DEFAULT NULL,
aut_nome varchar(40) DEFAULT NULL,
aut_apelido varchar(10) DEFAULT NULL,
aut_sexo char(1) DEFAULT NULL,
aut_telefone varchar(15) DEFAULT NULL,
aut_email varchar(40) DEFAULT NULL,
PRIMARY KEY (aut_codigo)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=latin1;

LOCK TABLES autores WRITE;
INSERT INTO autores VALUES (1,'I','Fernando Chinaglia','Fernando','M','11-5205-4907',''),(2,'A','Aguinaldo Aragon Fernandes','Aguinaldo','M','21-2568-1507',''),(3,'A','Vladimir Ferraz de Abreu','Vladimir','M','11-2148-1437',''),(4,'A','Willian Stallings','Stallings','M','','email@gmail.com'),(5,'A','Costinha','Costinha','M','1191551088','Costinha@gmail.com'),(6,'A','Magali','Ma','F','16','Ma@gmail.com');
UNLOCK TABLES;

CREATE TABLE livros (
liv_codigo int NOT NULL AUTO_INCREMENT,
liv_titulo varchar(50) DEFAULT NULL,
liv_edicao varchar(10) DEFAULT NULL,
liv_isbn varchar(20) DEFAULT NULL,
liv_ano decimal(10,0) DEFAULT NULL,
aut_codigo int NOT NULL,
liv_ativoinativo char(1) DEFAULT NULL,
PRIMARY KEY (liv_codigo),
KEY fk_livros_autores_idx (aut_codigo),
CONSTRAINT fk_livros_autores FOREIGN KEY (aut_codigo) REFERENCES autores (aut_codigo)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1;

LOCK TABLES livros WRITE;
INSERT INTO livros (liv_codigo, liv_titulo, liv_edicao, liv_isbn, liv_ano, aut_codigo, liv_ativoinativo) VALUES
(1,'Dominando o Delphi 7 - A Biblia','1ª Edição','853-46-1408-3',2001,3,'A'),
(2,'Arquitetura e Organização de Computadores ','8ª Edição','978-85-7605-564-8',2010,2,'A'),
(3,'Implantando a Governança de TI','4ª Edição','978-85-7452-658-4',2014,1,'A'),
(4,'dBase III Plus - Master Informática','1ª Edição','84-88094-03-05',1992,4,'A'),
(5,'Guia Mangá - Microprocessadores','1ª Edição','987-321',2016,2,'A'),
(6,'O Amigo','23ª Edição','103-8-3762-18',2011,1,'I'),
(7,'Manual NodeJS','1ª Edição','987-32-1008',2016,2,'A'),
(8,'Eletrônica Digital','3a Ed','54553334',2008,3,'A');
UNLOCK TABLES;

CREATE TABLE usuarios (
usu_codigo int NOT NULL AUTO_INCREMENT,
usu_nome varchar(40) DEFAULT NULL,
usu_apelido varchar(15) DEFAULT NULL,
usu_password varchar(20) DEFAULT NULL,
usu_usuario varchar(20) DEFAULT NULL,
usu_email varchar(60) DEFAULT NULL,
usu_celular varchar(15) DEFAULT NULL,
PRIMARY KEY (usu_codigo)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1;

LOCK TABLES usuarios WRITE;
INSERT INTO usuarios VALUES (1,'Antonio','Neto','1234','acneto','acneto.frc@hotmail.com','16999672122'),(2,'Maria Madalena','Maria','123','mariagc','mariamada@hotmail.com','16999671525');
UNLOCK TABLES;

CREATE TABLE automoveis (
id INT NOT NULL AUTO_INCREMENT,
marca VARCHAR(30) NOT NULL,
modelo VARCHAR(30) NOT NULL,
ano YEAR NOT NULL,
cor VARCHAR(20),
potencia INT,
valor DECIMAL(10,2),
placa VARCHAR(10),
aut_ativoinativo CHAR(1) DEFAULT NULL,
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO automoveis (marca, modelo, ano, cor, potencia, valor, placa) VALUES
('Ford', 'Fiesta', 2018, 'Vermelho', 120, 45000.00, 'ABC-1234'),
('Chevrolet', 'Onix', 2020, 'Preto', 130, 55000.00, 'DEF-5678'),
('Volkswagen', 'Golf', 2019, 'Prata', 150, 65000.00, 'GHI-9012'),
('Toyota', 'Corolla', 2021, 'Branco', 140, 90000.00, 'JKL-3456'),
('Honda', 'Civic', 2017, 'Azul', 135, 75000.00, 'MNO-7890'),
('Renault', 'Sandero', 2022, 'Cinza', 110, 48000.00, 'PQR-2345'),
('Nissan', 'Versa', 2019, 'Verde', 125, 52000.00, 'STU-6789'),
('Hyundai', 'HB20', 2020, 'Amarelo', 115, 50000.00, 'VWX-0123');

UPDATE automoveis SET aut_ativoinativo = 'A' WHERE placa = 'ABC-1234';
UPDATE automoveis SET aut_ativoinativo = 'A' WHERE placa = 'DEF-5678';
UPDATE automoveis SET aut_ativoinativo = 'I' WHERE placa = 'GHI-9012';
UPDATE automoveis SET aut_ativoinativo = 'A' WHERE placa = 'JKL-3456';
UPDATE automoveis SET aut_ativoinativo = 'I' WHERE placa = 'MNO-7890';
UPDATE automoveis SET aut_ativoinativo = 'A' WHERE placa = 'PQR-2345';
UPDATE automoveis SET aut_ativoinativo = 'I' WHERE placa = 'STU-6789';
UPDATE automoveis SET aut_ativoinativo = 'A' WHERE placa = 'VWX-0123';

CREATE TABLE CARRETOR (
crt_codigo INT PRIMARY KEY AUTO_INCREMENT,
crt_nome VARCHAR(10) NOT NULL,
crt_telefone VARCHAR(15),
crt_crea VARCHAR(10),
crt_status CHAR(1) DEFAULT 'A' CHECK (crt_status IN ('A', 'I'))
);

CREATE TABLE IMOVEL (
imo_codigo INT PRIMARY KEY AUTO_INCREMENT,
imo_tipo VARCHAR(15) NOT NULL,
imo_cidade VARCHAR(20),
imo_area INT,
imo_comodos INT,
crt_codigo INT,
imo_status CHAR(1) DEFAULT 'A' CHECK (imo_status IN ('A', 'I')),
FOREIGN KEY (crt_codigo) REFERENCES CARRETOR(crt_codigo)
);

INSERT INTO CARRETOR (crt_nome, crt_telefone, crt_crea, crt_status) VALUES
('Carlos', '(11) 98877-6655', '123456-F', 'A'),
('Maria', '(16) 99122-3344', '654321-F', 'A'),
('Ricardo', '(19) 98765-4321', '987001-F', 'A'),
('Ana', '(11) 91111-2222', '111222-F', 'A'),
('Joao', '(16) 93333-4444', '333444-F', 'I');

INSERT INTO IMOVEL (imo_tipo, imo_cidade, imo_area, imo_comodos, crt_codigo, imo_status) VALUES
('Apartamento', 'Sao Paulo', 85, 5, 1, 'A'),
('Casa', 'Campinas', 150, 7, 2, 'A'),
('Sitio', 'Franca', 5000, 10, 1, 'A'),
('Casa Terrea', 'Ribeirao Preto', 120, 6, 3, 'A'),
('Apartamento', 'Sao Paulo', 60, 4, 2, 'A'),
('Kitnet', 'Franca', 35, 2, 4, 'A'),
('Sobrado', 'Campinas', 180, 8, 1, 'I'),
('Chacara', 'Batatais', 2500, 6, 3, 'A'),
('Apartamento', 'Ribeirao Preto', 70, 4, 4, 'A'),
('Casa', 'Sao Paulo', 95, 5, 2, 'I'),
('Terreno', 'Franca', 1000, 0, 5, 'I');