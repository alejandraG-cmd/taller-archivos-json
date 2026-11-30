const { pool } = require('../config/mysqlDb');

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM productos');
  return rows;
};

const getById = async (id) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const [rows] = await pool.execute('SELECT * FROM productos WHERE id = ?', [numericId]);
  return rows[0] || null;
};

const create = async (producto) => {
  if (!producto || typeof producto !== 'object' || Array.isArray(producto)) {
    const err = new Error('Se esperaba un objeto con nombre y precio');
    err.status = 400;
    throw err;
  }

  const { nombre, precio, stock } = producto;

  if (!nombre || precio === undefined) {
    const err = new Error('nombre y precio son obligatorios');
    err.status = 400;
    throw err;
  }

  const precioNum = Number(precio);
  const stockNum = Number(stock ?? 0);

  const query = 'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)';
  const [result] = await pool.execute(query, [nombre, precioNum, stockNum]);

  return {
    id: result.insertId,
    nombre,
    precio: precioNum,
    stock: stockNum,
  };
};

const update = async (id, datos) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    const err = new Error('Se esperaba un objeto con datos validos');
    err.status = 400;
    throw err;
  }

  const existente = await getById(id);
  if (!existente) {
    return null;
  }

  const nombre = datos.nombre !== undefined ? datos.nombre : existente.nombre;
  const precio = datos.precio !== undefined ? Number(datos.precio) : Number(existente.precio);
  const stock = datos.stock !== undefined ? Number(datos.stock) : Number(existente.stock);

  const query = 'UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?';
  await pool.execute(query, [nombre, precio, stock, existente.id]);

  return {
    id: existente.id,
    nombre,
    precio,
    stock,
  };
};

const remove = async (id) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return false;
  }

  const [result] = await pool.execute('DELETE FROM productos WHERE id = ?', [numericId]);
  return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
