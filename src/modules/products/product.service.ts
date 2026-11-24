import { ObjectId } from "mongodb";
import { Product, ProductDTO } from "./product.model";
import { ProductRepository } from "./product.repository";
import { BadRequestError, NotFoundError } from "../../shared/errors/AppError";

export class ProductService {

    private readonly productRepository = new ProductRepository();

    async create(data: ProductDTO): Promise<Product> {
        const name = this.requireString(data?.name, "name");
        const description = this.requireString(data?.description, "description");
        const category = this.requireString(data?.category, "category");
        const price = this.requireNumber(data?.price, "price");
        const stock = data.stock === undefined ? 0 : this.requireInteger(data.stock, "stock");

        const now = new Date();
        return this.productRepository.create({
            name,
            description,
            price,
            stock,
            category,
            active: typeof data.active === "boolean" ? data.active : true,
            createdAt: now,
            updatedAt: now,
        });
    }

    async findAll(category?: string): Promise<Product[]> {
        return this.productRepository.findAll(category);
    }

    async findById(id: string): Promise<Product> {
        const product = await this.productRepository.findById(this.toObjectId(id));
        if (!product) {
            throw new NotFoundError("Producto no encontrado");
        }
        return product;
    }

    async update(id: string, data: ProductDTO): Promise<Product> {
        const objectId = this.toObjectId(id);
        const changes: Partial<Product> = {};

        if (data.name !== undefined) changes.name = this.requireString(data.name, "name");
        if (data.description !== undefined) changes.description = this.requireString(data.description, "description");
        if (data.category !== undefined) changes.category = this.requireString(data.category, "category");
        if (data.price !== undefined) changes.price = this.requireNumber(data.price, "price");
        if (data.stock !== undefined) changes.stock = this.requireInteger(data.stock, "stock");
        if (data.active !== undefined) {
            if (typeof data.active !== "boolean") {
                throw new BadRequestError("El campo 'active' debe ser booleano");
            }
            changes.active = data.active;
        }

        if (Object.keys(changes).length === 0) {
            throw new BadRequestError("No se enviaron campos para actualizar");
        }
        changes.updatedAt = new Date();

        const updated = await this.productRepository.update(objectId, changes);
        if (!updated) {
            throw new NotFoundError("Producto no encontrado");
        }
        return updated;
    }

    async delete(id: string): Promise<void> {
        const deleted = await this.productRepository.delete(this.toObjectId(id));
        if (!deleted) {
            throw new NotFoundError("Producto no encontrado");
        }
    }

    private requireString(value: unknown, field: string): string {
        if (typeof value !== "string" || value.trim() === "") {
            throw new BadRequestError(`El campo '${field}' es obligatorio y debe ser un texto no vacío`);
        }
        return value.trim();
    }

    private requireNumber(value: unknown, field: string): number {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
            throw new BadRequestError(`El campo '${field}' es obligatorio y debe ser un número mayor o igual a 0`);
        }
        return value;
    }

    private requireInteger(value: unknown, field: string): number {
        if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
            throw new BadRequestError(`El campo '${field}' debe ser un entero mayor o igual a 0`);
        }
        return value;
    }

    private toObjectId(id: string): ObjectId {
        if (!ObjectId.isValid(id)) {
            throw new BadRequestError(`Identificador inválido: ${id}`);
        }
        return new ObjectId(id);
    }
}