import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, OneToMany } from "typeorm";
import { DiscountType } from "../enum/type.enum";
import { IsEnum } from "class-validator";
import { BasketEntity } from "src/modules/basket/entity/basket.entity";

@Entity(EntityNames.Discount)
export class DiscountEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;
  @Column({ type: "decimal", nullable: true })
  percent: number;
  @Column({ type: "decimal", nullable: true })
  amount: number;
  @Column({ nullable: true })
  limit: number;
  @Column({ nullable: true, default: 0 })
  usage: number;
  @Column({ nullable: true })
  expires_in: Date;
  @Column({ nullable: true })
  productId: number;
  @IsEnum(DiscountType)
  @Column({ type: "enum", enum: DiscountType })
  type: string;
  @OneToMany(() => BasketEntity, (basket) => basket.discount)
  baskets: BasketEntity[];
}
