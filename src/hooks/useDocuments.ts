import { useState, useCallback, useRef } from 'react';
import { api } from '../api/client';
import type { Document, CreateDocumentData, UpdateDocumentData } from '../types';

export function useDocuments(folderId?: string) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchPromise = useRef<Promise<void> | null>(null);

  if (fetchPromise.current == null) {
    fetchPromise.current = api.getDocuments(folderId)
      .then(data => {
        setDocuments(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : '获取文档失败');
        setLoading(false);
      });
  }

  const fetchDocuments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getDocuments(folderId);
      setDocuments(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取文档失败');
    } finally {
      setLoading(false);
    }
  }, [folderId]);

  const fetchDocument = useCallback(async (id: string) => {
    try {
      setError(null);
      const data = await api.getDocument(id);
      setCurrentDocument(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取文档失败');
      return null;
    }
  }, []);

  const createDocument = useCallback(async (data: CreateDocumentData) => {
    try {
      setError(null);
      const doc = await api.createDocument(data);
      setDocuments(prev => [doc, ...prev]);
      setCurrentDocument(doc);
      return doc;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建文档失败');
      return null;
    }
  }, []);

  const updateDocument = useCallback(async (id: string, data: UpdateDocumentData) => {
    try {
      setError(null);
      const doc = await api.updateDocument(id, data);
      setDocuments(prev => prev.map(d => d.id === id ? doc : d));
      if (currentDocument?.id === id) {
        setCurrentDocument(doc);
      }
      return doc;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新文档失败');
      return null;
    }
  }, [currentDocument]);

  const deleteDocument = useCallback(async (id: string) => {
    try {
      setError(null);
      await api.deleteDocument(id);
      setDocuments(prev => prev.filter(d => d.id !== id));
      if (currentDocument?.id === id) {
        setCurrentDocument(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除文档失败');
    }
  }, [currentDocument]);

  return {
    documents,
    currentDocument,
    setCurrentDocument,
    loading,
    error,
    fetchDocuments,
    fetchDocument,
    createDocument,
    updateDocument,
    deleteDocument,
  };
}
