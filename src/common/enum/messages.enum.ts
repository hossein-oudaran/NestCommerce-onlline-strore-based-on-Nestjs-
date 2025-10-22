export enum PublicMessage {
  CreateProduct = "Created product successfully",
  CreateProductDetail = "Created detail of product successfully",
  CreateProductSize = "Created size of product successfully",
  CreateProductColor = "Created color of product successfully",
  CreateDiscount = "Created discount successfully",
  CreateBasket = "Created basket successfully",
  CreateAddress = "Created address successfully",
  CreateProfile = "Created profile successfully",
  UpdateProduct = "Updated product successfully",
  UpdateProductDetail = "Updated detail of product successfully",
  UpdateProductSize = "Updated size of product successfully",
  UpdateProductColor = "Updated color of product successfully",
  UpdateDiscount = "Updated discount successfully",
  UpdateProfile = "Updated profile successfully",
  UpdateAddress = "Updated address successfully",
  DeleteProduct = "Deleted product successfully",
  DeleteProductDetail = "Deleted detail of product successfully",
  DeleteProductSize = "Deleted size of product successfully",
  DeleteProductColor = "Deleted color of product successfully",
  DeleteDiscount = "Deleted discount successfully",
  DeleteAddress = "Deleted address successfully",
  DeleteProductFromBasket = "Deleted product from basket successfully",
  DiscountApplied = "Discount applied successfully",
}

export enum BadRequestMessage {
  InvalidType = "Product type is invalid",
  InvalidAmountFormat = "Amount should be a number",
  InvalidPercentFormat = "percent should be a number",
  DiscountTypeConflict = "Only one type of discount is allowed: either percent or amount.",
  OutOfStockProduct = "Product is out of stock.",
  InvalidColorSelection = "Color selection is required for this product type.",
  InvalidSizeSelection = "Size selection is required for this product type.",
  DiscountProductNotInBasket = "The product associated with this discount is not found in the basket.",
  DiscountLimitExceeded = "Discount usage limit has been reached.",
  DiscountExpired = "This discount code has expired.",
  DiscountAlreadyApplied = "This discount has already been applied to the selected product.",
  InvalidDiscountProductConfig = "Invalid product discount configuration.",
  BasketIsEmpty = "Basket is empty",
}

export enum NotFoundMessage {
  Product = "Not found product",
  ProductSizes = "Not found sizes",
  ProductColors = "Not found colors",
  ProductDetail = "Not found product detail",
  ProductSize = "Not found product size",
  ProductColor = "Not found product color",
  Discount = "Not found discount",
  Basket = "Not found basket",
  User = "Not found user",
  Address = "Not found address",
  Profile = "Profile not found for this user",
}

export enum ConflictMessage {
  DiscountCode = "Discount code already exists",
}

export enum ZarinpalMessage {
  Error = "ZarinpalError",
  ConnectionFailed = "Connection Failed On Zarinpal",
}

export enum AuthMessages {
  NotFoundAccount = "Not Found Account",
  CodeExpired = "The Code Has Expired",
  LoginSuccessfully = "You Logged-in Successfully",
  PleaseLogin = "Please Log In To Your Account",
  IncorrectPassword = "Your Password Is Incorrect",
  IncorrectEmail = "Your Email Is Incorrect",
  IncorrectMobileFormat = "Your Phone Number Format Is Incorrect",
  AlreadyExistEmail = "Email Is Already Exist",
  AlreadyExistMobile = "Mobile Is Already Exist",
  AlreadyLoggedOut = "You already logged out",
  DoesNotMatchPassword = "Password Does Not match",
  SignupSuccessfully = "User Signup Successfully",
  EmailOrPasswordIsIncorrect = "Email Or Password Is Incorrect",
  LoggedInSuccessfully = "You Logged-In Successfully",
  OTPSent = "Otp sent successfully",
  IncorrectOtp = "Otp code is incorrect",
  LogoutSuccessfully = "Logged out successfully",
  PasswordChangedSuccessfully = "Password changed successfully",
}
