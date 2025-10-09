export enum PublicMessage {
  CreateProduct = "Created product successfully",
  CreateProductDetail = "Created detail of product successfully",
  CreateProductSize = "Created size of product successfully",
  CreateProductColor = "Created color of product successfully",
  CreateDiscount = "Created discount successfully",
  UpdateProduct = "Updated product successfully",
  UpdateProductDetail = "Updated detail of product successfully",
  UpdateProductSize = "Updated size of product successfully",
  UpdateProductColor = "Updated color of product successfully",
  UpdateDiscount = "Updated discount successfully",
  DeleteProduct = "Deleted product successfully",
  DeleteProductDetail = "Deleted detail of product successfully",
  DeleteProductSize = "Deleted size of product successfully",
  DeleteProductColor = "Deleted color of product successfully",
  DeleteDiscount = "Deleted discount successfully",
}

export enum BadRequestMessage {
  InvalidType = "Product type is invalid",
  InvalidAmountFormat = "Amount should be a number",
  InvalidPercentFormat = "percent should be a number",
  DiscountTypeConflict = "Only one type of discount is allowed: either percent or amount.",
}

export enum NotFoundMessage {
  Product = "Not found product",
  ProductSizes = "Not found sizes",
  ProductColors = "Not found colors",
  ProductDetail = "Not found product detail",
  ProductSize = "Not found product size",
  ProductColor = "Not found product color",
  Discount = "Not found discount",
}

export enum ConflictMessage {
DiscountCode = "Discount code already exists"
}
