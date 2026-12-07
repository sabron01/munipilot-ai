import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
  BadRequestException,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { type AuthService } from "./auth.service";
import { SessionGuard } from "./session.guard";
import { CreateSessionDto } from "./create-session.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post("sessions")
  async login(
    @Body() body: CreateSessionDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    if (!body.username.trim() || !body.password)
      throw new BadRequestException(
        "Identifiant et mot de passe obligatoires.",
      );
    const result = await this.auth.login(
      body.username,
      body.password,
      request.ip ?? "unknown",
    );
    response.cookie("pm_session", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60 * 1000,
    });
    return { user: result.user };
  }
  @Delete("sessions/current")
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.auth.logout(request.cookies?.pm_session as string | undefined);
    response.clearCookie("pm_session", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
  }
  @Get("me")
  @UseGuards(SessionGuard)
  async me(@Req() request: Request & { currentUser?: unknown }) {
    return { user: request.currentUser };
  }
}
