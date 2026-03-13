import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { DocumentsModule } from "./documents/documents.module";
import { ProjectsModule } from "./projects/projects.module";
import { TasksModule } from "./tasks/tasks.module";
import { UsersModule } from "./users/users.module";

@Module({
  imports: [AuthModule, UsersModule, ProjectsModule, TasksModule, DocumentsModule]
})
export class AppModule {}
