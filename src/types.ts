// src/types.ts

export type ProductType = 'cafe' | 'cafetera' | 'accesorio';

// Define la estructura de un producto
export interface Product {
    id: number;
    nombre: string;
    precio: number;
    tipo: ProductType;
    opciones: string[];
    imagen: string;
}