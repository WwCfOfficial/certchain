export interface FileAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: string;
}

export interface ContentSection {
  id: string;
  title: string;
  body: string;
  collapsed: boolean;
  order: number;
  attachments: FileAttachment[];
}

export interface ContentPage {
  id: string;
  title: string;
  description: string;
  sections: ContentSection[];
  attachments: FileAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface ContentModule {
  id: string;
  title: string;
  pages: ContentPage[];
  order: number;
}

export interface CreatePageRequest {
  title: string;
  description: string;
  moduleId?: string;
  sections: Omit<ContentSection, "id">[];
}

export interface UpdatePageRequest {
  title?: string;
  description?: string;
  sections?: Omit<ContentSection, "id">[];
  attachments?: FileAttachment[];
}
