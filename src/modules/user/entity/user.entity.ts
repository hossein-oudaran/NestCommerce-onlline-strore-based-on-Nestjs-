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
  UpdateDateColumn,
} from "typeorm";
import { OtpEntity } from "./otp.entity";
import { ProfileEntity } from "./profile.entity";
import { BasketEntity } from "src/modules/basket/entity/basket.entity";
import { RoleEntity } from "src/modules/RBAC/entities/role.entity";
import { PaymentEntity } from "src/modules/payment/entity/payment.entity";
import { OrderEntity } from "src/modules/order/entity/order.entity";

@Entity(EntityNames.User)
export class UserEntity extends BaseEntity {
  @Column({ nullable: true, unique: true })
  email: string;
  @Column({ nullable: true })
  password: string;
  @Column({ nullable: true })
  profileId: number;
  @Column({ nullable: true })
  roleId: number;
  @Column({nullable: true, default: 0})
  reset_password_count: number;
  @Column({ nullable: true, unique: true })
  mobile: string;
  @Column({ default: false })
  mobile_verify: boolean;
  @Column({ default: false })
  isProtected: boolean;
  @CreateDateColumn()
  created_at: Date;
  @UpdateDateColumn()
  updated_at: Date;
  @Column({ nullable: true })
  otpId: number;
  @Column({ type: "varchar", nullable: true })
  hashed_refresh_token: string | null;

  @OneToOne(() => OtpEntity, (otp) => otp.user)
 
  otp: OtpEntity;

  @OneToOne(() => ProfileEntity, (profile) => profile.user)
  @JoinColumn()
  profile: ProfileEntity;

  @OneToMany(() => BasketEntity, (basket) => basket.user)
  basket: BasketEntity;
  @ManyToOne(() => RoleEntity, (role) => role.users, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  role: RoleEntity;

  @OneToMany(() => PaymentEntity, (payment) => payment.user)
  payments: PaymentEntity[];

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];
}
