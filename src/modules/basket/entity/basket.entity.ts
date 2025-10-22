import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { DiscountEntity } from "src/modules/discount/entity/discount.entity";
import { ProductColorEntity } from "src/modules/product/entities/product-color.entity";
import { ProductSizeEntity } from "src/modules/product/entities/product-size.entity";
import { ProductEntity } from "src/modules/product/entities/product.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity(EntityNames.Basket)
export class BasketEntity extends BaseEntity {
  @Column({ nullable: true })
  productId: number;
  @Column({ nullable: true })
  sizeId: number;
  @Column({ nullable: true })
  colorId: number;
  @Column({ nullable: true })
  discountId: number | null;
  @Column()
  count: number;
  @Column()
  userId: number;

  @ManyToOne(() => UserEntity, (user) => user.basket, { onDelete: "CASCADE" })
  user: UserEntity;

  @ManyToOne(() => ProductEntity, (product) => product.baskets, {
    onDelete: "CASCADE",
  })
  product: ProductEntity;
  @ManyToOne(() => ProductColorEntity, (color) => color.baskets, {
    onDelete: "CASCADE",
  })
  color: ProductColorEntity;
  @ManyToOne(() => ProductSizeEntity, (size) => size.baskets, {
    onDelete: "CASCADE",
  })
  size: ProductSizeEntity;
  @ManyToOne(() => DiscountEntity, (discount) => discount.baskets, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "discountId" })
  discount: DiscountEntity;
}
