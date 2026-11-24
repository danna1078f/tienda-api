import { ObjectId } from "mongodb";

export interface Product {
    _id?: ObjectId;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Datos que el cliente puede enviar sobre un producto.
 * El servicio valida qué es obligatorio según la operación.
 */
export interface ProductDTO {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    category?: string;
    active?: boolean;
}