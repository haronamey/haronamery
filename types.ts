
export enum Role {
    ADMIN = 'ADMIN',
    USER = 'USER',
}

export interface User {
    id: string;
    username: string;
    password?: string; // Should be handled securely in a real app
    role: Role;
}

export enum InventoryCategory {
    DIESEL = 'ديزل',
    OILS = 'زيوت',
    SPARE_PARTS = 'قطع غيار',
    RAW_MATERIALS = 'مواد خام',
}

export interface InventoryItem {
    id: string;
    name: string;
    category: InventoryCategory;
    quantity: number;
    unit: 'لتر' | 'قطعة' | 'طن';
    lowStockThreshold: number;
    lastUpdated: string;
}

export interface GeneratorLog {
    id: string;
    date: string;
    generatorId: string;
    previousReading: number;
    currentReading: number;
    dieselConsumed: number;
    powerProduced: number; // in kWh
}

export enum PurchaseOrderStatus {
    PENDING = 'معلق',
    APPROVED = 'موافق عليه',
    COMPLETED = 'مكتمل',
}

export interface PurchaseOrder {
    id: string;
    itemName: string;
    quantity: number;
    unit: string;
    status: PurchaseOrderStatus;
    requestDate: string;
    supplier?: string;
}

export interface ProductionOrder {
    id: string;
    productName: string;
    quantity: number;
    unit: 'طن' | 'لتر' | 'عدد';
    orderDate: string;
    status: 'PENDING' | 'COMPLETED';
}

export interface DieselDispenseOrder {
    id: string;
    date: string;
    amount: number;
    notes?: string;
}

export interface AppData {
    users: User[];
    inventory: InventoryItem[];
    generatorLogs: GeneratorLog[];
    purchaseOrders: PurchaseOrder[];
    productionOrders: ProductionOrder[];
    dieselDispenseOrders: DieselDispenseOrder[];
}
