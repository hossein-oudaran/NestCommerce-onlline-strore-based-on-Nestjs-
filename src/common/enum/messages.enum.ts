export enum PublicMessage {
  CreateProduct = "Created product successfully",
  CreateProductDetail = "Created detail of product successfully",
  UpdateProduct = "Updated product successfully",
  UpdateProductDetail = "Updated detail of product successfully",
  DeleteProduct = "Deleted product successfully",
  DeleteProductDetail = "Deleted detail of product successfully",
}

export enum BadRequestMessage {
  InvalidType = "Product type is invalid",
}

export enum NotFoundMessage {
  Product = "Not found product",
  ProductDetail = "Not found product detail",
}
