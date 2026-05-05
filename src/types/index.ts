export interface Folder {
  id: string;
  name: string;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  folder_id: string | null;
  created_at: string;
  updated_at: string;
  tags?: Tag[];
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Version {
  id: string;
  document_id: string;
  title: string;
  content: string;
  created_at: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface CreateDocumentData {
  title: string;
  content?: string;
  folder_id?: string | null;
  tag_ids?: string[];
}

export interface UpdateDocumentData {
  title?: string;
  content?: string;
  folder_id?: string | null;
  tag_ids?: string[];
}

export interface CreateFolderData {
  name: string;
  parent_id?: string | null;
}

export interface UpdateFolderData {
  name?: string;
  parent_id?: string | null;
}

export interface CreateNoteData {
  title: string;
  content?: string;
  color?: string;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
  color?: string;
}

export interface CreateTagData {
  name: string;
  color: string;
}
