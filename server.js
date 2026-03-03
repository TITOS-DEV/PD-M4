//create const fopr dependencies
require('dotenv').config()
const express = require('express');
const multer = require('multer');
const { parse } = require('csv-parse');
const { Pool } = require('pg');
const fs = require('fs');

//CONECT TO MONGO DB
// const { MongoClient } = require('mongodb');
// const { create } = require('domain');
// const uri = process.env.DB_MONGO;
// const client = new MongoClient(uri);


//conect to postgress
const app = express();
app.use(express.json());
const upload = multer({ dest: 'uploads/' });

///CONECT WITH VARIABLES ENVIROMENT
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// conection mongo a DB
let logsCollection;
async function connectDB() {
    try {
        // Coneción
        await client.connect();
        console.log('Conectado');

        //DB
        const db = client.db('app');

        // colección en Mongo
        logsCollection = db.collection('logs');
        console.log('logs creado');

    } catch (error) {
        console.log(error);
    }
}
connectDB();

// mongo function
async function saveLog(action) {
    try {
        await logsCollection.insertOne({
            action,
            created_at: new Date()
        });
        console.log(`log ${action} agregado`)
        
    } catch (error) {
        console.log('error en saveLog');
        
    }
}

//API REST FOR INSERT MANY DATA 

//CATEGORYS
app.post('/api/upload/categorys', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.name}')`).join(',');
                    await pool.query(`INSERT INTO categorys (name) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                res.status(500).json({ error: 'internal server error' });
            }
        });
});

//customers
app.post('/api/upload/customers', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.name}','${r.email}','${r.address}')`).join(',');
                    await pool.query(`INSERT INTO customers (name, email, address) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                console.error(error)
                res.status(500).json({ error: 'internal server error' });
            }
        });
});

//suppliers
app.post('/api/upload/suppliers', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.name}','${r.email}')`).join(',');
                    await pool.query(`INSERT INTO suppliers (name, email) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                console.error(error)
                res.status(500).json({ error: 'internal server error' });
            }
        });
});


//products
app.post('/api/upload/products', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.sku}','${r.name}','${r.price}','${r.supplier_id}','${r.category_id}')`).join(',');
                    await pool.query(`INSERT INTO products (sku, name, price, supplier_id, category_id) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                console.error(error)
                res.status(500).json({ error: 'internal server error' });
            }
        });
});


//detail_transaction
app.post('/api/upload/detail_transaction', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.unit_price}','${r.quantity}','${r.total_line_value}','${r.supplier_id}','${r.product_id}','${r.customer_id}')`).join(',');
                    await pool.query(`INSERT INTO detail_transaction (unit_price, quantity, total_line_value, supplier_id, product_id, customer_id) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                console.error(error)
                res.status(500).json({ error: 'internal server error' });
            }
        });
});

//transactions
app.post('/api/upload/transactions', upload.single('archivo'), (req, res) => {
    const rows = [];
    fs.createReadStream(req.file.path)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', row => rows.push(row))
        .on('end', async () => {
            try {
                if (rows.length) {
                    const values = rows.map(r => `('${r.name}','${r.date}','${r.detail_transaction_id}')`).join(',');
                    await pool.query(`INSERT INTO transactions (name, date, detail_transaction_id) VALUES ${values}`);
                }
                saveLog('INSERT');
                res.json({ ok: true, total: rows.length });
            } catch (error) {
                console.error(error)
                res.status(500).json({ error: 'internal server error' });
            }
        });
});


//QUERYS ADVANCES//
app.get('/api/query/number1', async (req, res) => {
    try {
        const [rows] = await pool.query(`
                SELECT * FROM categorys WHERE id = 1
        `);
        res.json(rows);
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Error en la base de datos' });
    }
});



//listen at port
app.listen(3001, () => {
    saveLog('conect to api');
    console.log('http://localhost:3001');
})


