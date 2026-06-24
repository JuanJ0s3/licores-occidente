
const express=require('express');
const cors=require('cors');
const sqlite3=require('sqlite3').verbose();
const app=express();
app.use(cors()); app.use(express.json());
const db=new sqlite3.Database('tienda.db');
db.serialize(()=>{
db.run('CREATE TABLE IF NOT EXISTS mensajes(id INTEGER PRIMARY KEY,nombre TEXT,correo TEXT,mensaje TEXT)');
db.run('CREATE TABLE IF NOT EXISTS pedidos(id INTEGER PRIMARY KEY,nombre TEXT,telefono TEXT,total REAL)');
});
app.post('/api/contacto',(req,res)=>{
 const {nombre,correo,mensaje}=req.body;
 db.run('INSERT INTO mensajes(nombre,correo,mensaje) VALUES(?,?,?)',[nombre,correo,mensaje]);
 res.json({ok:true});
});
app.post('/api/pedidos',(req,res)=>{
 const {nombre,telefono,total}=req.body;
 db.run('INSERT INTO pedidos(nombre,telefono,total) VALUES(?,?,?)',[nombre,telefono,total]);
 res.json({ok:true});
});
app.listen(3000,()=>console.log('Servidor iniciado'));
