import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { ProductEntity } from "./product.entity";
import { BasketEntity } from "src/modules/basket/entity/basket.entity";
import { OrderItemsEntity } from "src/modules/order/entity/order-items.entity";
import { ImageEntity } from "src/modules/image/entity/image.entity";

@Entity(EntityNames.ProductColor)
export class ProductColorEntity extends BaseEntity {
  @Column()
  productId: number;

  @Column()
  color_name: string;

  @Column()
  color_code: string;

  @Column()
  count: number;

  @Column({ type: "decimal" })
  price: number;

  @Column({ type: "decimal", default: 0 })
  discount: number;

  @Column({ default: false })
  active_discount: boolean;

  @ManyToOne(() => ProductEntity, (product) => product.colors, {
    onDelete: "CASCADE",
  })
  product: ProductEntity;

  @OneToMany(() => BasketEntity, (basket) => basket.color)
  baskets: BasketEntity[];

  @OneToMany(() => OrderItemsEntity, (order) => order.color)
  orders: OrderItemsEntity[];

  @OneToMany(() => ImageEntity, (images) => images.productColor)
  images: ImageEntity[];
}
