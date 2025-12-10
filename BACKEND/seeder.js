const db = require('./db');
const { faker } = require('@faker-js/faker');

const PRODUCTOS_MULTIBAZAR = [
    // ELECTRODOMÉSTICOS
    { nombre: "Licuadora Oster 600W", categoria: "Electrodomésticos", precioBase: 280, imagen: "https://images.unsplash.com/photo-1586201375761-83865001e31b?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Microondas Samsung 20L", categoria: "Electrodomésticos", precioBase: 650, imagen: "https://images.unsplash.com/photo-1585511582220-365f3d1d7b36?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Ventilador Industrial 18''", categoria: "Electrodomésticos", precioBase: 320, imagen: "https://images.unsplash.com/photo-1617093727343-b9a45e768f51?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Plancha a vapor Philips", categoria: "Electrodomésticos", precioBase: 180, imagen: "https://images.unsplash.com/photo-1615874694520-85dbb54f31d0?auto=format&fit=crop&w=300&q=80" },

    // MATERIAL ESCOLAR
    { nombre: "Cuaderno Tamaño Carta 100 Hojas", categoria: "Escolar", precioBase: 12, imagen: "https://images.unsplash.com/photo-1584473457409-04e93308c28f?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Caja de Lápices de Colores 24u", categoria: "Escolar", precioBase: 25, imagen: "https://images.unsplash.com/photo-1604933834210-0c58ce56e376?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Resaltadores Pastel 6u", categoria: "Escolar", precioBase: 30, imagen: "https://images.unsplash.com/photo-1569383732771-c7c4e8ea6c3e?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Mochila Escolar Grande", categoria: "Escolar", precioBase: 95, imagen: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=300&q=80" },

    // ROPA
    { nombre: "Polera Deportiva Dry-Fit", categoria: "Ropa", precioBase: 45, imagen: "https://images.unsplash.com/photo-1620799139504-7fefc0a3a647?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Camisa Formal Slim Fit", categoria: "Ropa", precioBase: 75, imagen: "https://images.unsplash.com/photo-1520975918318-3a28eb3bb90d?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Pantalón Jean Clásico", categoria: "Ropa", precioBase: 95, imagen: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=300&q=80" },
    { nombre: "Zapatillas Urbanas Unisex", categoria: "Ropa", precioBase: 140, imagen: "https://images.unsplash.com/photo-1528701800489-20be8ce986dd?auto=format&fit=crop&w=300&q=80" }
];

const VARIACIONES = [
    { nombre: "Premium", factor: 1.3 },
    { nombre: "Económico", factor: 0.9 },
    { nombre: "Nuevo Modelo", factor: 1.2 },
    { nombre: "Edición Limitada", factor: 1.4 },
    { nombre: "Estándar", factor: 1.0 },
    { nombre: "Reforzado", factor: 1.1 },
    { nombre: "Importado", factor: 1.25 },
    { nombre: "Local", factor: 1.0 },
    { nombre: "Alta Calidad", factor: 1.15 }
];

async function sembrarDatos() {
    console.log("🛒 Regenerando catálogo de MultiBazar...");

    try {
        await db.query('TRUNCATE TABLE productos');
        console.log("🧹 Tabla limpiada.");

        for (let i = 0; i < 50; i++) {
            const base = PRODUCTOS_MULTIBAZAR[Math.floor(Math.random() * PRODUCTOS_MULTIBAZAR.length)];
            const variacion = VARIACIONES[Math.floor(Math.random() * VARIACIONES.length)];

            const nombre = `${base.nombre} ${variacion.nombre}`;
            const categoria = base.categoria;

            // CÁLCULO DE PRECIO REALISTA (Redondeado a 0.50 / 0.00)
            const variacionAzar = (Math.random() * 10) - 5;
            let precioCalculado = (base.precioBase * variacion.factor) + variacionAzar;

            let precioFinal = Math.round(precioCalculado * 2) / 2;
            precioFinal = Math.max(5, precioFinal); 

            // STOCK
            let stock;
            if (Math.random() < 0.1) {
                stock = faker.number.int({ min: 0, max: 5 });
            } else {
                stock = faker.number.int({ min: 6, max: 100 });
            }

            const imagen = base.imagen;
            const descripcion = `Producto ${variacion.nombre.toLowerCase()} disponible en MultiBazar. Categoría: ${categoria}.`;

            await db.query(
                'INSERT INTO productos (nombre, categoria, precio, stock, descripcion, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
                [nombre, categoria, precioFinal.toFixed(2), stock, descripcion, imagen]
            );

            process.stdout.write("🛍️");
        }

        console.log("\n\n✨ ¡CATÁLOGO GENERADO CON ÉXITO!");
        process.exit();

    } catch (error) {
        console.error("\n❌ Error:", error);
        process.exit(1);
    }
}

sembrarDatos();
