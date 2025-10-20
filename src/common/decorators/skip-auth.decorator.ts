import { SetMetadata } from "@nestjs/common";

export const SKIP_AUTH = " SKIP_AUTH";

export const Skip_Auth = () => SetMetadata(Skip_Auth, true);
