export enum PublicMessage {
  CreateProduct = "Created product successfully",
  CreateProductDetail = "Created detail of product successfully",
  CreateProductSize = "Created size of product successfully",
  CreateProductColor = "Created color of product successfully",
  UpdateProduct = "Updated product successfully",
  UpdateProductDetail = "Updated detail of product successfully",
  UpdateProductSize = "Updated size of product successfully",
  UpdateProductColor = "Updated color of product successfully",
  DeleteProduct = "Deleted product successfully",
  DeleteProductDetail = "Deleted detail of product successfully",
  DeleteProductSize = "Deleted size of product successfully",
  DeleteProductColor = "Deleted color of product successfully",
}

export enum BadRequestMessage {
  InvalidType = "Product type is invalid",

}

export enum NotFoundMessage {
  Product = "Not found product",
  ProductSizes = "Not found sizes",
  ProductColors= "Not found colors",
  ProductDetail = "Not found product detail",
  ProductSize = "Not found product size",
  ProductColor = "Not found product color",
}
