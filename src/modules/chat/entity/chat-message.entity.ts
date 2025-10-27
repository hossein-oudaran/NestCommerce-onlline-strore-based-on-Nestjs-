import { BaseEntity } from "src/common/abstracts/base.entity";
import { EntityNames } from "src/common/enum/entity-name.enum";
import { Column, Entity } from "typeorm";

@Entity(EntityNames.chatMessages)
export class ChatMessageEntity extends BaseEntity {
  @Column()
  fromUserId: string;

  @Column({ nullable: true })
  toUserId: string;

  @Column()
  message: string;

  @Column({ nullable: true })
  roomId: string;
}
