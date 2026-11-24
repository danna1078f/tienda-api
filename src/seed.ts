import { connectDB, getDb, closeDB } from "./config/database";
import { Product } from "./modules/products/product.model";

const now = new Date();

const item = (
    name: string,
    description: string,
    price: number,
    stock: number,
    category: string
): Product => ({
    name,
    description,
    price,
    stock,
    category,
    active: true,
    createdAt: now,
    updatedAt: now,
});

const products: Product[] = [
    item("Audífonos Bluetooth", "Audífonos inalámbricos con cancelación de ruido y 20 horas de batería", 129900, 40, "Electrónica"),
    item("Smartwatch deportivo", "Reloj inteligente con GPS, monitor de ritmo cardíaco y resistencia al agua", 249900, 25, "Electrónica"),
    item("Cargador portátil 10000 mAh", "Batería externa compacta con dos puertos USB y carga rápida", 79900, 60, "Electrónica"),
    item("Mouse inalámbrico", "Mouse ergonómico con receptor USB y 12 meses de batería", 49900, 80, "Electrónica"),
    item("Teclado mecánico", "Teclado mecánico retroiluminado con switches rojos", 189900, 30, "Electrónica"),
    item("Lámpara de escritorio LED", "Lámpara con brazo flexible, tres niveles de brillo y puerto USB", 69900, 35, "Hogar"),
    item("Juego de sábanas queen", "Sábanas de microfibra suave, juego de cuatro piezas", 119900, 20, "Hogar"),
    item("Cafetera de goteo", "Cafetera programable de 12 tazas con filtro permanente", 159900, 15, "Hogar"),
    item("Set de sartenes antiadherentes", "Juego de tres sartenes con recubrimiento antiadherente", 139900, 18, "Hogar"),
    item("Camiseta deportiva", "Camiseta transpirable de secado rápido", 59900, 100, "Ropa"),
    item("Jean clásico", "Jean de corte recto en denim resistente", 129900, 50, "Ropa"),
    item("Chaqueta impermeable", "Chaqueta ligera con capucha y costuras selladas", 219900, 22, "Ropa"),
    item("Tenis running", "Tenis livianos con amortiguación para correr largas distancias", 279900, 28, "Deportes"),
    item("Botella térmica 750 ml", "Botella de acero inoxidable que mantiene el frío por 24 horas", 54900, 90, "Deportes"),
    item("Tapete de yoga", "Tapete antideslizante de 6 mm con correa de transporte", 64900, 45, "Deportes"),
];

const run = async (): Promise<void> => {
    await connectDB();
    const collection = getDb().collection<Product>("products");

    await collection.deleteMany({});
    const result = await collection.insertMany(products);

    console.log(`Se insertaron ${result.insertedCount} productos.`);
    await closeDB();
};

run().catch(async (error) => {
    console.error("Error al ejecutar el seed:", error);
    await closeDB();
    process.exit(1);
});