const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(process.cwd(), 'data', 'productos.json');

// Verifica que el archivo exista y tenga contenido valido
const asegurarArchivo = async () => {
  try {
    const stats = await fs.stat(filePath);
    if (stats.size === 0) {
      await fs.writeFile(filePath, '[]', 'utf-8');
    }
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, '[]', 'utf-8');
  }
};

const leerDatos = async () => {
  await asegurarArchivo();

  const buffer = await fs.readFile(filePath);
  let texto = buffer.toString('utf-8');

  // Limpiar posibles caracteres BOM
  if (texto.charCodeAt(0) === 0xfeff || texto.charCodeAt(0) === 0xfffe) {
    texto = texto.slice(1);
  }

  if (texto.trim() === '') {
    return [];
  }

  try {
    return JSON.parse(texto);
  } catch (error) {
    console.error('JSON danado, reiniciando archivo:', error.message);
    await fs.writeFile(filePath, '[]', 'utf-8');
    return [];
  }
};

const escribirDatos = async (datos) => {
  await fs.writeFile(filePath, JSON.stringify(datos, null, 2), 'utf-8');
};

const inicializarDB = async () => {
  await asegurarArchivo();
  console.log('Base de datos JSON lista en:', filePath);
};

module.exports = { inicializarDB, leerDatos, escribirDatos };
