import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";
import { ProductEntity } from "./product.entity";
import { BasketEntity } from "src/modules/basket/entity/basket.entity";
import { OrderItemsEntity } from "src/modules/order/entity/order-items.entity";
import { ImageEntity } from "src/modules/image/entity/image.entity";

@Entity(EntityNames.ProductSize)
export class ProductSizeEntity extends BaseEntity {
  @Column()
  productId: number;

  @Column()
  size: string;

  @Column()
  count: number;

  @Column({ type: "decimal" })
  price: number;

  @Column({ type: "decimal", default: 0 })
  discount: number;

  @Column({ default: false })
  active_discount: boolean;

  @ManyToOne(() => ProductEntity, (product) => product.sizes, {
    onDelete: "CASCADE",
  })
  product: ProductEntity;

  @OneToMany(() => BasketEntity, (basket) => basket.size)
  baskets: BasketEntity[];

  @OneToMany(() => OrderItemsEntity, (order) => order.size)
  orders: OrderItemsEntity[];

  @OneToMany(() => ImageEntity, (images) => images.productSize)
  images: ImageEntity[];
}
