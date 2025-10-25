import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { isJWT } from "class-validator";
import { Request } from "express";
import { AuthMessages, NotFoundMessage } from "src/common/enum/messages.enum";
import { AuthService } from "../auth.service";
import { Skip_Auth } from "src/common/decorators/skip-auth.decorator";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "src/modules/user/entity/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    private reflector: Reflector
  ) {}
  async canActivate(context: ExecutionContext) {
    const isSkippedAuth = this.reflector.get<boolean>(
      Skip_Auth,
      context.getHandler()
    );
    if (isSkippedAuth) return true;
    const httpContext = context.switchToHttp();
    const request: Request = httpContext.getRequest<Request>();
    const token = this.extractToken(request);
    const payload = await this.authService.validateAccessToken(token);

    const user = await this.userRepository.findOne({
      where: { id: payload.id },
      relations: {
        role: {
          permissions: {
            permission: true,
          },
        },
      },
    });

    if (!user) throw new UnauthorizedException(NotFoundMessage.User);

    request.user = user;

    return true;
  }

  protected extractToken(request: Request) {
    const { authorization } = request.headers;
    if (!authorization || authorization.trim() == "")
      throw new UnauthorizedException(AuthMessages.PleaseLogin);
    const [bearer, token] = authorization?.split(" ");

    if (!bearer || bearer.toLowerCase() !== "bearer" || !token || !isJWT(token))
      throw new UnauthorizedException(AuthMessages.PleaseLogin);
    return token;
  }
}
