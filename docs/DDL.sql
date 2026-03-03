create database postrges;

create table categorys(
	id SERIAL primary key,
	name varchar(45)
);

create table suppliers(
	id SERIAL primary key,
	name VARCHAR(45),
	email VARCHAR(120)
);

create table customers(
	id SERIAL primary key,
	name VARCHAR(45),
	email VARCHAR(120),
	address VARCHAR(65),
	phone VARCHAR(45)
);

create table products(
	id SERIAL primary key,
	sku VARCHAR(45),
	name VARCHAR(45),
	price INT,
	supplier_id INT,
	category_id INT,
	FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
	FOREIGN KEY (category_id) REFERENCES categorys(id)
);

create table detail_transaction(
	id SERIAL primary key,
	unit_price INT,
	quantity INT,
	total_line_value INT,
	supplier_id INT,
	product_id INT,
	customer_id INT,
	FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
	FOREIGN KEY (product_id) REFERENCES products(id),
	FOREIGN KEY (customer_id) REFERENCES customers(id)
);

create table transactions(
	id SERIAL primary key,
	name VARCHAR(45),
	date DATE,
	detail_transaction_id INT,
	FOREIGN KEY (detail_transaction_id) REFERENCES detail_transaction(id)
);