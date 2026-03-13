import { Injectable } from "@nestjs/common";
import { CreateTaskDto } from "./dto/create-task.dto";

@Injectable()
export class TasksService {
  private readonly tasks = [
    {
      id: "task-1",
      projectId: "proj-1",
      title: "Valider le mapping des donnees de comptes",
      status: "in_progress",
      priority: "critical",
      dueAt: "2026-03-15T09:00:00Z",
      assigneeIds: ["usr-claire", "usr-louis"]
    },
    {
      id: "task-2",
      projectId: "proj-2",
      title: "Publier la V3 du cahier d integration",
      status: "blocked",
      priority: "high",
      dueAt: "2026-03-14T08:00:00Z",
      assigneeIds: ["usr-nassim"]
    }
  ];

  findAll() {
    return this.tasks;
  }

  create(input: CreateTaskDto) {
    const task = {
      id: `task-${this.tasks.length + 1}`,
      status: "todo",
      ...input
    };
    this.tasks.push(task);
    return task;
  }
}
