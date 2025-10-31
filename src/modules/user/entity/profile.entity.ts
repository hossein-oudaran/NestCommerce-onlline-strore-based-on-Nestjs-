import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, CreateDateColumn, Entity, OneToMany, OneToOne } from "typeorm";
import { UserEntity } from "./user.entity";
import { UserAddressEntity } from "./address.entity";

@Entity(EntityNames.Profile)
export class ProfileEntity extends BaseEntity {
  @Column({ nullable: true })
  nick_name: string;
  @Column({ nullable: true })
  bio: string;
  @Column({ nullable: true })
  gender: string;
  @Column({ nullable: true })
  birthday: Date;
  @Column()
  userId: number;
  @CreateDateColumn()
  created_at: Date;

  @OneToOne(() => UserEntity, (user) => user.profile, { onDelete: "CASCADE" })
  user: UserEntity;

  @OneToMany(() => UserAddressEntity, (addresses) => addresses.profile)
  addresses: UserAddressEntity[];
}
