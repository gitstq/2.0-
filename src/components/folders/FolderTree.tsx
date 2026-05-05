import { useState } from 'react';
import type { Folder } from '../../types';
import FolderItem from './FolderItem';

interface FolderTreeProps {
  folders: Folder[];
  selectedFolderId?: string | null;
  onSelectFolder?: (folderId: string | null) => void;
}

export default function FolderTree({ folders, selectedFolderId, onSelectFolder }: FolderTreeProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const rootFolders = folders.filter(f => f.parent_id === null);

  const getChildren = (parentId: string): Folder[] => {
    return folders.filter(f => f.parent_id === parentId);
  };

  if (folders.length === 0) {
    return (
      <p className="text-xs text-ink-muted/40 py-2 px-1">暂无文件夹</p>
    );
  }

  return (
    <div className="space-y-0.5">
      <button
        onClick={() => onSelectFolder?.(null)}
        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${
          selectedFolderId === null || selectedFolderId === undefined
            ? 'bg-sidebar-active text-ink font-medium'
            : 'text-ink-muted hover:bg-sidebar-hover hover:text-ink'
        }`}
      >
        <span>所有文档</span>
      </button>
      {rootFolders.map(folder => (
        <FolderItem
          key={folder.id}
          folder={folder}
          depth={0}
          expanded={expandedIds.has(folder.id)}
          selected={selectedFolderId === folder.id}
          onToggleExpand={() => toggleExpand(folder.id)}
          onSelect={() => onSelectFolder?.(folder.id)}
          children={getChildren(folder.id)}
          getChildren={getChildren}
          expandedIds={expandedIds}
          onToggleExpandById={toggleExpand}
        />
      ))}
    </div>
  );
}
