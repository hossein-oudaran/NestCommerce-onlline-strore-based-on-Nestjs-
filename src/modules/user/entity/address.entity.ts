import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, CreateDateColumn, Entity, ManyToOne } from "typeorm";
import { ProfileEntity } from "./profile.entity";

@Entity(EntityNames.UserAddress)
export class UserAddressEntity extends BaseEntity {
  @Column()
  title: string;
  @Column()
  province: string;
  @Column()
  city: string;
  @Column()
  address: string;
  @Column({ nullable: true })
  postal_code: string;
  @Column()
  userId: number;
  @Column({ default: true })
  isDefault: boolean;
  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => ProfileEntity, (profile) => profile.addresses, {
    onDelete: "CASCADE",
  })
  profile: ProfileEntity;
}
