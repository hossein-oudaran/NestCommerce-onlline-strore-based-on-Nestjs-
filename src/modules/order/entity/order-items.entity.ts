import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, ManyToOne } from "typeorm";
import { OrderEntity } from "./order.entity";
import { ProductEntity } from "src/modules/product/entities/product.entity";
import { ProductSizeEntity } from "src/modules/product/entities/product-size.entity";
import { ProductColorEntity } from "src/modules/product/entities/product-color.entity";

@Entity(EntityNames.OrderItems)
export class OrderItemsEntity extends BaseEntity {
  @Column()
  orderId: number;
  @Column()
  productId: number;
  @Column({ nullable: true })
  colorId: number | null;
  @Column({ nullable: true })
  sizeId: number | null;
  @Column({ nullable: true })
  count: number;

  @ManyToOne(() => OrderEntity, (order) => order.items)
  order: OrderEntity;

  @ManyToOne(() => ProductEntity, (product) => product.orders)
  product: ProductEntity;

  @ManyToOne(() => ProductSizeEntity, (size) => size.orders)
  size: ProductSizeEntity;

  @ManyToOne(() => ProductColorEntity, (color) => color.orders)
  color: ProductColorEntity;
}
