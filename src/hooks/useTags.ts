import { useState, useCallback, useRef } from 'react';
import { api } from '../api/client';
import type { Tag, CreateTagData } from '../types';

export function useTags() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchPromise = useRef<Promise<void> | null>(null);

  if (fetchPromise.current == null) {
    fetchPromise.current = api.getTags()
      .then(data => {
        setTags(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : '获取标签失败');
        setLoading(false);
      });
  }

  const fetchTags = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getTags();
      setTags(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取标签失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTag = useCallback(async (data: CreateTagData) => {
    try {
      setError(null);
      const tag = await api.createTag(data);
      setTags(prev => [...prev, tag]);
      return tag;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建标签失败');
      return null;
    }
  }, []);

  const deleteTag = useCallback(async (id: string) => {
    try {
      setError(null);
      await api.deleteTag(id);
      setTags(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除标签失败');
    }
  }, []);

  return {
    tags,
    loading,
    error,
    fetchTags,
    createTag,
    deleteTag,
  };
}
