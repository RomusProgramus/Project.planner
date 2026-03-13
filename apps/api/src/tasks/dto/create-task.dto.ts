import { IsArray, IsDateString, IsIn, IsOptional, IsString } from "class-validator";

export class CreateTaskDto {
  @IsString()
  projectId!: string;

  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn(["low", "medium", "high", "critical"])
  priority!: "low" | "medium" | "high" | "critical";

  @IsOptional()
  @IsDateString()
  dueAt?: string;

  @IsOptional()
  @IsArray()
  assigneeIds?: string[];
}
