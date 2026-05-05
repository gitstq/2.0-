import { useState, useEffect } from 'react';
import { X, Clock, RotateCcw } from 'lucide-react';
import { api } from '../../api/client';
import type { Version } from '../../types';

interface VersionHistoryProps {
  documentId: string;
  onClose: () => void;
}

export default function VersionHistory({ documentId, onClose }: VersionHistoryProps) {
  const [versions, setVersions] = useState<Version[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState<Version | null>(null);

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        setLoading(true);
        const data = await api.getVersions(documentId);
        setVersions(data);
      } catch {
        // silent fail
      } finally {
        setLoading(false);
      }
    };
    fetchVersions();
  }, [documentId]);

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-72 border-l border-border-warm bg-cream/30 flex flex-col h-full animate-slide-in">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-warm">
        <h3 className="font-serif text-sm font-semibold text-ink flex items-center gap-1.5">
          <Clock size={14} />
          版本历史
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded text-ink-muted hover:text-ink hover:bg-cream transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-xs text-ink-muted">加载中...</span>
          </div>
        ) : versions.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-xs text-ink-muted/50">暂无版本记录</span>
          </div>
        ) : (
          <div className="py-1">
            {versions.map(version => (
              <div
                key={version.id}
                onClick={() => setSelectedVersion(version)}
                className={`px-4 py-3 cursor-pointer transition-colors border-l-2 ${
                  selectedVersion?.id === version.id
                    ? 'bg-sidebar-active border-soft-orange'
                    : 'border-transparent hover:bg-sidebar-hover'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-ink">{version.title}</span>
                  <RotateCcw size={12} className="text-ink-muted/40" />
                </div>
                <p className="text-[10px] text-ink-muted/60 mt-1">{formatTime(version.created_at)}</p>
                {version.content && (
                  <p className="text-[10px] text-ink-muted/40 mt-1 line-clamp-2">
                    {version.content.slice(0, 100)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedVersion && (
        <div className="border-t border-border-warm px-4 py-3">
          <p className="text-[10px] text-ink-muted mb-2">预览版本: {formatTime(selectedVersion.created_at)}</p>
          <div className="text-xs text-ink-light bg-paper rounded p-2 max-h-32 overflow-y-auto">
            {selectedVersion.content?.slice(0, 300) || '空白内容'}
          </div>
        </div>
      )}
    </div>
  );
}
