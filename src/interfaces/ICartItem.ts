/**
 * Cart item interface definition
 */
export interface CartItem {
    name: string;
    price: string;
    imageUrl: string;
    quantity?: number;
    id?: string;
}