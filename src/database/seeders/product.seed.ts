import { DataSource } from "typeorm";
import { ProductType } from "src/modules/product/enum/type.enum";
import { ProductEntity } from "src/modules/product/entities/product.entity";
import { ProductDetailEntity } from "src/modules/product/entities/product-detail.entity";
import { ProductColorEntity } from "src/modules/product/entities/product-color.entity";
import { ProductSizeEntity } from "src/modules/product/entities/product-size.entity";

export class ProductSeeder {
  constructor(private dataSource: DataSource) {}

  async run() {
    const productRepo = this.dataSource.getRepository(ProductEntity);
    const detailRepo = this.dataSource.getRepository(ProductDetailEntity);
    const colorRepo = this.dataSource.getRepository(ProductColorEntity);
    const sizeRepo = this.dataSource.getRepository(ProductSizeEntity);

    const product = productRepo.create({
      title: "خاک گربه پریمیوم گارفیلد",
      content: "خاک بنتونیتی ضد بو و آنتی‌باکتریال",
      slug: "garfield-premium-litter",
      code: "P1001",
      count: 100,
      type: ProductType.Single,
      price: 120000,
      discount: 10,
      active_discount: true,
    });

    await productRepo.save(product);

    await detailRepo.save([
      detailRepo.create({
        productId: product.id,
        key: "وزن",
        value: "10 کیلوگرم",
      }),
      detailRepo.create({
        productId: product.id,
        key: "مبدا",
        value: "آلمان",
      }),
    ]);

    await colorRepo.save([
      colorRepo.create({
        productId: product.id,
        color_name: "خاکستری روشن",
        color_code: "#CCCCCC",
        price: 125000,
        count: 50,
      }),
    ]);

    await sizeRepo.save([
      sizeRepo.create({
        productId: product.id,
        size: "10kg",
        price: 120000,
        count: 30,
      }),
    ]);

    console.log("✅ Sample product created.");
  }
}
