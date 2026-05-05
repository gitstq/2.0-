import { useState, useCallback, useRef } from 'react';
import { api } from '../api/client';
import type { Folder, CreateFolderData, UpdateFolderData } from '../types';

export function useFolders() {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchPromise = useRef<Promise<void> | null>(null);

  if (fetchPromise.current == null) {
    fetchPromise.current = api.getFolders()
      .then(data => {
        setFolders(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : '获取文件夹失败');
        setLoading(false);
      });
  }

  const fetchFolders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getFolders();
      setFolders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取文件夹失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createFolder = useCallback(async (data: CreateFolderData) => {
    try {
      setError(null);
      const folder = await api.createFolder(data);
      setFolders(prev => [...prev, folder]);
      return folder;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建文件夹失败');
      return null;
    }
  }, []);

  const updateFolder = useCallback(async (id: string, data: UpdateFolderData) => {
    try {
      setError(null);
      const folder = await api.updateFolder(id, data);
      setFolders(prev => prev.map(f => f.id === id ? folder : f));
      return folder;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新文件夹失败');
      return null;
    }
  }, []);

  const deleteFolder = useCallback(async (id: string) => {
    try {
      setError(null);
      await api.deleteFolder(id);
      setFolders(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除文件夹失败');
    }
  }, []);

  return {
    folders,
    loading,
    error,
    fetchFolders,
    createFolder,
    updateFolder,
    deleteFolder,
  };
}
