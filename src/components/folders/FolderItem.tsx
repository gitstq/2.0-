import { ChevronRight, Folder as FolderIcon, FolderOpen } from 'lucide-react';
import type { Folder } from '../../types';

interface FolderItemProps {
  folder: Folder;
  depth: number;
  expanded: boolean;
  selected: boolean;
  onToggleExpand: () => void;
  onSelect: () => void;
  children: Folder[];
  getChildren: (parentId: string) => Folder[];
  expandedIds: Set<string>;
  onToggleExpandById: (id: string) => void;
}

export default function FolderItem({
  folder,
  depth,
  expanded,
  selected,
  onToggleExpand,
  onSelect,
  children,
  getChildren,
  expandedIds,
  onToggleExpandById,
}: FolderItemProps) {
  const hasChildren = children.length > 0;

  return (
    <div>
      <div
        className={`flex items-center gap-1 px-2 py-1.5 rounded text-xs cursor-pointer transition-colors ${
          selected
            ? 'bg-sidebar-active text-ink font-medium'
            : 'text-ink-muted hover:bg-sidebar-hover hover:text-ink'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => {
          onSelect();
          if (hasChildren) onToggleExpand();
        }}
      >
        <ChevronRight
          size={12}
          className={`flex-shrink-0 transition-transform ${expanded ? 'rotate-90' : ''} ${
            !hasChildren ? 'opacity-0' : ''
          }`}
        />
        {expanded ? (
          <FolderOpen size={14} className="flex-shrink-0 text-soft-orange" />
        ) : (
          <FolderIcon size={14} className="flex-shrink-0 text-ink-muted" />
        )}
        <span className="truncate">{folder.name}</span>
      </div>

      {expanded && hasChildren && (
        <div className="animate-slide-in">
          {children.map(child => (
            <FolderItem
              key={child.id}
              folder={child}
              depth={depth + 1}
              expanded={expandedIds.has(child.id)}
              selected={selected && false}
              onToggleExpand={() => onToggleExpandById(child.id)}
              onSelect={() => onToggleExpandById(child.id)}
              children={getChildren(child.id)}
              getChildren={getChildren}
              expandedIds={expandedIds}
              onToggleExpandById={onToggleExpandById}
            />
          ))}
        </div>
      )}
    </div>
  );
}
