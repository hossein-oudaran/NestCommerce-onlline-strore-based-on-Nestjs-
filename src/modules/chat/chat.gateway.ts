import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
import { Socket, Server } from "socket.io";
import { ChatService } from "./chat.service";
import { CreateMessageDto, JoinRoomDto } from "./dto/chat.dto";
import { BadRequestException } from "@nestjs/common";
import { BadRequestMessage } from "src/common/enum/messages.enum";

@WebSocketGateway({
  cors: { origin: "*" },
})
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  constructor(private chatService: ChatService) {}

  private activeUsers = new Map<string, string>();

  afterInit(server: Server) {
    console.log("Chat WebSocket initialized");
  }

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    this.activeUsers.delete(client.id);
  }

  @SubscribeMessage("join")
  async handleJoin(
    @MessageBody() payload: JoinRoomDto,
    @ConnectedSocket() client: Socket
  ) {
    this.activeUsers.set(client.id, payload.userId);
    if (payload.roomId) client.join(payload.roomId);
    client.emit("joined", { message: "You joined", userId: payload.userId });
  }

  @SubscribeMessage("send_message")
  async handleMessage(
    @MessageBody() dto: CreateMessageDto,
    @ConnectedSocket() client: Socket
  ) {
    const fromUserId = this.activeUsers.get(client.id);

    if (!fromUserId) {
      throw new BadRequestException(BadRequestMessage.UserNotJoined);
    }

    await this.chatService.createMessage(fromUserId, dto);

    if (dto.roomId) {
      client.to(dto.roomId).emit("receive_message", { ...dto, fromUserId });
    } else if (dto.toUserId) {
      const targetSocketId = [...this.activeUsers.entries()].find(
        ([_, uid]) => uid === dto.toUserId
      )?.[0];
      if (targetSocketId)
        client
          .to(targetSocketId)
          .emit("receive_message", { ...dto, fromUserId });
    } else {
      client.broadcast.emit("receive_message", { ...dto, fromUserId });
    }
  }
}
