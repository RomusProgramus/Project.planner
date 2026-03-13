import { Controller, Get } from "@nestjs/common";

@Controller("users")
export class UsersController {
  @Get()
  findAll() {
    return [
      { id: "usr-claire", fullName: "Claire Dumont", role: "project_manager", status: "active" },
      { id: "usr-nassim", fullName: "Nassim Benaissa", role: "contributor", status: "active" },
      { id: "usr-emma", fullName: "Emma Laurent", role: "reader", status: "suspended" }
    ];
  }
}
