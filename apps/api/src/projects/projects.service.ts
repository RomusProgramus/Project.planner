import { Injectable } from "@nestjs/common";
import { CreateProjectDto } from "./dto/create-project.dto";

@Injectable()
export class ProjectsService {
  private readonly projects = [
    {
      id: "proj-1",
      name: "Migration CRM Europe",
      status: "active",
      ownerUserId: "usr-claire",
      dueDate: "2026-04-18"
    },
    {
      id: "proj-2",
      name: "Portail fournisseurs",
      status: "at_risk",
      ownerUserId: "usr-nassim",
      dueDate: "2026-03-29"
    }
  ];

  findAll() {
    return this.projects;
  }

  create(input: CreateProjectDto) {
    const project = {
      id: `proj-${this.projects.length + 1}`,
      status: "draft",
      ownerUserId: "usr-claire",
      ...input
    };
    this.projects.push(project);
    return project;
  }
}
