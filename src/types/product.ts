// 分类
export interface Category {
  id: string;
  name: string;
  description: string;
}

// 产品
export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
}

// 具体商品
export interface Item {
  id: string;
  productId: string;
  listPrice: number;
  unitCost: number;
  supplierId: number;
  status: string;
  attribute1: string;
  attribute2: string;
  attribute3: string;
  attribute4: string;
  attribute5: string;
  quantity: number;
} 