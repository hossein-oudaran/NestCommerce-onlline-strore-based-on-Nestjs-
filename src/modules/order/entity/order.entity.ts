import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from "typeorm";
import { OrderStatus } from "../enum/order-status.enum";
import { OrderItemsEntity } from "./order-items.entity";
import { PaymentEntity } from "src/modules/payment/entity/payment.entity";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { UserAddressEntity } from "src/modules/user/entity/address.entity";

@Entity(EntityNames.Order)
export class OrderEntity extends BaseEntity {
  @Column()
  userId: number;
  @Column({ type: "enum", enum: OrderStatus, default: OrderStatus.Pending })
  status: string;
  @Column()
  addressId: number;
  @Column({ nullable: true })
  paymentId: number;
  @Column()
  final_amount: number;
  @Column()
  discount_amount: number;
  @Column()
  total_amount: number;
  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => OrderItemsEntity, (items) => items.order, {
    onDelete: "CASCADE",
  })
  items: OrderItemsEntity[];

  @OneToOne(() => PaymentEntity, (payment) => payment.order, {
    onDelete: "SET NULL",
  })
  @JoinColumn()
  payment: PaymentEntity;

  @ManyToOne(() => UserEntity, (user) => user.orders, { onDelete: "CASCADE" })
  user: UserEntity;

  @ManyToOne(() => UserAddressEntity, { eager: true, onDelete: "SET NULL" })
  address: UserAddressEntity;
}
