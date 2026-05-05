import type {
  Document,
  Folder,
  Tag,
  Version,
  Note,
  CreateDocumentData,
  UpdateDocumentData,
  CreateFolderData,
  UpdateFolderData,
  CreateNoteData,
  UpdateNoteData,
  CreateTagData,
} from '../types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '请求失败' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
}

export const api = {
  getDocuments: (folderId?: string) =>
    request<Document[]>(`/api/documents${folderId ? `?folder_id=${folderId}` : ''}`),

  getDocument: (id: string) =>
    request<Document>(`/api/documents/${id}`),

  createDocument: (data: CreateDocumentData) =>
    request<Document>('/api/documents', { method: 'POST', body: JSON.stringify(data) }),

  updateDocument: (id: string, data: UpdateDocumentData) =>
    request<Document>(`/api/documents/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteDocument: (id: string) =>
    request<void>(`/api/documents/${id}`, { method: 'DELETE' }),

  getFolders: () =>
    request<Folder[]>('/api/folders'),

  createFolder: (data: CreateFolderData) =>
    request<Folder>('/api/folders', { method: 'POST', body: JSON.stringify(data) }),

  updateFolder: (id: string, data: UpdateFolderData) =>
    request<Folder>(`/api/folders/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteFolder: (id: string) =>
    request<void>(`/api/folders/${id}`, { method: 'DELETE' }),

  getNotes: () =>
    request<Note[]>('/api/notes'),

  createNote: (data: CreateNoteData) =>
    request<Note>('/api/notes', { method: 'POST', body: JSON.stringify(data) }),

  updateNote: (id: string, data: UpdateNoteData) =>
    request<Note>(`/api/notes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteNote: (id: string) =>
    request<void>(`/api/notes/${id}`, { method: 'DELETE' }),

  getTags: () =>
    request<Tag[]>('/api/tags'),

  createTag: (data: CreateTagData) =>
    request<Tag>('/api/tags', { method: 'POST', body: JSON.stringify(data) }),

  deleteTag: (id: string) =>
    request<void>(`/api/tags/${id}`, { method: 'DELETE' }),

  getVersions: (documentId: string) =>
    request<Version[]>(`/api/documents/${documentId}/versions`),

  getVersion: (id: string) =>
    request<Version>(`/api/versions/${id}`),

  exportMarkdown: (id: string) =>
    request<{ content: string }>(`/api/documents/${id}/export/markdown`),

  exportHtml: (id: string) =>
    request<{ content: string }>(`/api/documents/${id}/export/html`),
};
