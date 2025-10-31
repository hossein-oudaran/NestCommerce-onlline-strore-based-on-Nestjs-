import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity, JoinColumn, OneToOne } from "typeorm";
import { UserEntity } from "./user.entity";

@Entity(EntityNames.Otp)
export class OtpEntity extends BaseEntity {
  @Column()
  code: string;
  @Column()
  expires_in: Date;
  @Column()
  userId: number;

  @OneToOne(() => UserEntity, (user) => user.otp, { onDelete: "CASCADE" })
  @JoinColumn()
  user: UserEntity;
}
