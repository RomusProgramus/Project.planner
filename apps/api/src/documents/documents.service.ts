import { Injectable } from "@nestjs/common";
import { CreateDocumentDto } from "./dto/create-document.dto";

@Injectable()
export class DocumentsService {
  private readonly documents = [
    {
      id: "doc-1",
      projectId: "proj-2",
      title: "Cahier_Integration.pdf",
      currentVersion: 3,
      uploadedBy: "usr-nassim"
    }
  ];

  findAll() {
    return this.documents;
  }

  create(input: CreateDocumentDto) {
    const document = {
      id: `doc-${this.documents.length + 1}`,
      currentVersion: 1,
      uploadedBy: "usr-claire",
      ...input
    };
    this.documents.push(document);
    return document;
  }
}
