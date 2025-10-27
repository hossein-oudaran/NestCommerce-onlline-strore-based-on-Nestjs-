export class CreateMessageDto {
  message: string;
  toUserId?: string;
  roomId?: string;
}

export class JoinRoomDto {
  userId: string;
  roomId?: string;
}
