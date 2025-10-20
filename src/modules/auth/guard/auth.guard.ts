import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { isJWT } from "class-validator";
import { Request } from "express";
import { AuthMessages } from "src/common/enum/messages.enum";
import { AuthService } from "../auth.service";
import { Skip_Auth } from "src/common/decorators/skip-auth.decorator";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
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
    request.user = await this.authService.validateAccessToken(token);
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
