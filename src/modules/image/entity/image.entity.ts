import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { ProductColorEntity } from "src/modules/product/entities/product-color.entity";
import { ProductSizeEntity } from "src/modules/product/entities/product-size.entity";
import { ProductEntity } from "src/modules/product/entities/product.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity(EntityNames.Image)
export class ImageEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  location: string;

  @Column()
  key: string;

  @Column()
  alt: string;

  @Column({ nullable: true })
  userId: number;

  @Column({ nullable: true })
  productId: number;

  @Column({ type: "int", nullable: true })
  colorId: number | null;

  @Column({ type: "int", nullable: true })
  sizeId: number | null;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => ProductEntity, (product) => product.images, {
    onDelete: "CASCADE",
  })
 @JoinColumn({ name: "productId" })
  product: ProductEntity;

  @ManyToOne(() => ProductColorEntity, (productColor) => productColor.images, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "colorId" })
  productColor: ProductColorEntity;

  @ManyToOne(() => ProductSizeEntity, (productSize) => productSize.images, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "sizeId" })
  productSize: ProductSizeEntity;
}
