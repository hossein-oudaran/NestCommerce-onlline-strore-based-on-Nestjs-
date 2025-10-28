import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { OrderEntity } from "src/modules/order/entity/order.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToOne } from "typeorm";

@Entity(EntityNames.Payment)
export class PaymentEntity extends BaseEntity {
  @Column()
  amount: number;
  @Column({ default: false })
  status: boolean;
  @Column({ unique: true })
  invoice_number: string;
  @Column({ nullable: true })
  refId: string;
  @Column({ nullable: true })
  authority: string;
  @Column({ nullable: true })
  orderId: number;
  @CreateDateColumn()
  created_at: Date;

  @OneToOne(() => OrderEntity, (order) => order.payment, {
    onDelete: "CASCADE",
  })
  order: OrderEntity;

  @ManyToOne(() => UserEntity, (user) => user.payments, {
    onDelete: "CASCADE",
  })
  user: UserEntity;
}
