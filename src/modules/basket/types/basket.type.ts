export interface BasketProduct {
  id: number;
  title: string;
  slug: string;
  price: number;
  discount: number;
  active_discount: boolean;
  finalPrice: number;
  discountCode: string | null;
  count: number;
  sizeId: number | null;
  colorId: number | null;
}
