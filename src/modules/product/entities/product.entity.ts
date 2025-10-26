import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, CreateDateColumn, Entity, OneToMany } from "typeorm";
import { ProductDetailEntity } from "./product-detail.entity";
import { ProductSizeEntity } from "./product-size.entity";
import { ProductType } from "../enum/type.enum";
import { ProductColorEntity } from "./product-color.entity";
import { BasketEntity } from "src/modules/basket/entity/basket.entity";
import { OrderItemsEntity } from "src/modules/order/entity/order-items.entity";
import { ImageEntity } from "src/modules/image/entity/image.entity";

@Entity(EntityNames.Product)
export class ProductEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  content: string;

  @Column()
  slug: string;

  @Column()
  code: string;

  @Column({ default: 0 })
  count: number;

  @Column({ enum: ProductType })
  type: string;

  @Column({ type: "decimal", nullable: true })
  price: number;

  @Column({ type: "decimal", nullable: true, default: 0 })
  discount: number;

  @Column({ nullable: true, default: false })
  active_discount: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => ProductDetailEntity, (detail) => detail.product)
  details: ProductDetailEntity[];

  @OneToMany(() => ProductSizeEntity, (size) => size.product)
  sizes: ProductSizeEntity[];

  @OneToMany(() => ProductColorEntity, (color) => color.product)
  colors: ProductColorEntity[];

  @OneToMany(() => BasketEntity, (baskets) => baskets.product)
  baskets: BasketEntity[];

  @OneToMany(() => OrderItemsEntity, (order) => order.product)
  orders: OrderItemsEntity[];

  @OneToMany(() => ImageEntity, (images) => images.product)
  images: ImageEntity[];
}
