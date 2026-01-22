
export type Product = {
    id: string;
    name: string;
    price: number;
    stock: number;
}

export type CreateProductRequest = Pick<Product,'name'|'price'> & {'initialStock':number}

export type UpdateProductRequest = Pick<Product,'name'|'price'>

export type AdjustStockRequest = {quantity: number;}

export type DeleteProductResponse = Pick<Product,'id'>