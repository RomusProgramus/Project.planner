import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateDocumentDto } from "./dto/create-document.dto";
import { DocumentsService } from "./documents.service";

@Controller("documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get()
  findAll() {
    return this.documentsService.findAll();
  }

  @Post()
  create(@Body() input: CreateDocumentDto) {
    return this.documentsService.create(input);
  }
}
