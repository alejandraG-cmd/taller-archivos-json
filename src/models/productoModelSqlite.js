const db = require('../config/sqliteDb');

const getAll = async () => {
  return db.prepare('SELECT * FROM productos').all();
};

const getById = async (id) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }
  const producto = db.prepare('SELECT * FROM productos WHERE id = ?').get(numericId);
  return producto || null;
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

  const stmt = db.prepare('INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)');
  const info = stmt.run(nombre, precioNum, stockNum);

  return {
    id: Number(info.lastInsertRowid),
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
  const precio = datos.precio !== undefined ? Number(datos.precio) : existente.precio;
  const stock = datos.stock !== undefined ? Number(datos.stock) : existente.stock;

  db.prepare('UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?').run(
    nombre,
    precio,
    stock,
    Number(id)
  );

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
  const info = db.prepare('DELETE FROM productos WHERE id = ?').run(numericId);
  return info.changes > 0;
};

module.exports = { getAll, getById, create, update, remove };
