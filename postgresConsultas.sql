create table clientes (
	id_cli SERIAL PRIMARY KEY,
	nombre varchar(30),
	apellidos varchar(30),
	telefono varchar(30),
	direccion varchar(30),
	correo varchar(30)
);


select * from clientes;

INSERT INTO clientes (nombre, apellidos, telefono, direccion, correo)
VALUES
('Juan', 'Perez', '123456789', 'Calle Falsa 123', 'juan@mail.com'),
('Ana', 'Lopez', '987654321', 'Av. Siempre Viva 456', 'ana@mail.com'),
('Carlos', 'Gomez', '555123456', 'Calle Real 789', 'carlos@mail.com'),
('Laura', 'Martinez', '444987654', 'Av. Libertad 101', 'laura@mail.com'),
('Miguel', 'Sanchez', '333555666', 'Calle Sol 202', 'miguel@mail.com'),
('Sofia', 'Ramirez', '777888999', 'Av. Luna 303', 'sofia@mail.com'),
('Pedro', 'Torres', '222333444', 'Calle Estrella 404', 'pedro@mail.com'),
('Valentina', 'Diaz', '999000111', 'Av. Mar 505', 'valentina@mail.com'),
('Diego', 'Fernandez', '666777888', 'Calle Cielo 606', 'diego@mail.com'),
('Camila', 'Morales', '111222333', 'Av. Tierra 707', 'camila@mail.com');





ç