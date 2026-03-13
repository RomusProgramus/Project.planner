import { Controller, Get } from "@nestjs/common";

@Controller("auth")
export class AuthController {
  @Get("me")
  getProfile() {
    return {
      user: {
        id: "usr-claire",
        email: "claire@studio-operations.test",
        name: "Claire Dumont",
        role: "project_manager"
      },
      organization: {
        id: "org-1",
        name: "Studio Operations"
      }
    };
  }
}
