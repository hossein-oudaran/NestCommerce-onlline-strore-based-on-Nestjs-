export enum PublicMessage {
  CreateProduct = "Created product successfully",
  CreateProductDetail = "Created detail of product successfully",
  CreateProductSize = "Created size of product successfully",
  UpdateProduct = "Updated product successfully",
  UpdateProductDetail = "Updated detail of product successfully",
  UpdateProductSize = "Updated size of product successfully",
  DeleteProduct = "Deleted product successfully",
  DeleteProductDetail = "Deleted detail of product successfully",
  DeleteProductSize = "Deleted size of product successfully",
}

export enum BadRequestMessage {
  InvalidType = "Product type is invalid",

}

export enum NotFoundMessage {
  Product = "Not found product",
  ProductSizes = "Not found sizes",
  ProductDetail = "Not found product detail",
  ProductSize = "Not found product size",
}
