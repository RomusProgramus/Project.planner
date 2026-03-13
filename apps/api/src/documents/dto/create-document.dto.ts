import { IsString } from "class-validator";

export class CreateDocumentDto {
  @IsString()
  projectId!: string;

  @IsString()
  title!: string;

  @IsString()
  fileName!: string;
}
