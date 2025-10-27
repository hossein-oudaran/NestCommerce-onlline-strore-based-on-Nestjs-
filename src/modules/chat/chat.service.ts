import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatMessageEntity } from './entity/chat-message.entity';
import { CreateMessageDto } from './dto/chat.dto';


@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatMessageEntity)
    private chatRepo: Repository<ChatMessageEntity>
  ) {}

  async createMessage(fromUserId: string, dto: CreateMessageDto) {
    const message = this.chatRepo.create({
      fromUserId,
      message: dto.message,
      toUserId: dto.toUserId,
      roomId: dto.roomId,
    });
    return this.chatRepo.save(message);
  }
}
