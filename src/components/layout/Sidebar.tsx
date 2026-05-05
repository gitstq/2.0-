import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  PenLine,
  StickyNote,
  FolderOpen,
  Tag,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
} from 'lucide-react';
import FolderTree from '../folders/FolderTree';
import TagManager from '../tags/TagManager';
import { useFolders } from '../../hooks/useFolders';
import { useTags } from '../../hooks/useTags';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { folders, createFolder } = useFolders();
  const { tags } = useTags();

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    await createFolder({ name: newFolderName.trim() });
    setNewFolderName('');
    setShowNewFolder(false);
  };

  if (collapsed) {
    return (
      <div className="w-12 sidebar-texture flex flex-col items-center py-4 gap-4">
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded text-ink-muted hover:text-ink hover:bg-sidebar-hover transition-colors"
        >
          <ChevronRight size={18} />
        </button>
        <button
          onClick={() => navigate('/')}
          className={`p-1.5 rounded transition-colors ${
            location.pathname === '/' ? 'text-soft-orange bg-sidebar-active' : 'text-ink-muted hover:text-ink hover:bg-sidebar-hover'
          }`}
        >
          <PenLine size={18} />
        </button>
        <button
          onClick={() => navigate('/notes')}
          className={`p-1.5 rounded transition-colors ${
            location.pathname === '/notes' ? 'text-soft-orange bg-sidebar-active' : 'text-ink-muted hover:text-ink hover:bg-sidebar-hover'
          }`}
        >
          <StickyNote size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="w-60 sidebar-texture flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-warm">
        <div className="flex items-center gap-2">
          <PenLine size={20} className="text-soft-orange" />
          <span className="font-serif text-base font-semibold text-ink">QuillCraft</span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded text-ink-muted hover:text-ink hover:bg-sidebar-hover transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      <div className="px-3 py-2">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            placeholder="搜索文档..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-sm bg-cream/60 border border-border-warm rounded-md placeholder:text-ink-muted/50 focus:outline-none focus:border-soft-orange/50 focus:bg-paper transition-colors"
          />
        </div>
      </div>

      <nav className="px-2 py-1">
        <button
          onClick={() => navigate('/')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
            location.pathname === '/'
              ? 'bg-sidebar-active text-ink font-medium'
              : 'text-ink-muted hover:bg-sidebar-hover hover:text-ink'
          }`}
        >
          <PenLine size={16} />
          <span>写作</span>
        </button>
        <button
          onClick={() => navigate('/notes')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
            location.pathname === '/notes'
              ? 'bg-sidebar-active text-ink font-medium'
              : 'text-ink-muted hover:bg-sidebar-hover hover:text-ink'
          }`}
        >
          <StickyNote size={16} />
          <span>灵感板</span>
        </button>
      </nav>

      <div className="flex-1 overflow-y-auto">
        <div className="px-3 pt-3 pb-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-ink-muted uppercase tracking-wider flex items-center gap-1.5">
              <FolderOpen size={12} />
              文件夹
            </span>
            <button
              onClick={() => setShowNewFolder(true)}
              className="p-0.5 rounded text-ink-muted hover:text-ink hover:bg-sidebar-hover transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          {showNewFolder && (
            <div className="mb-2 animate-fade-in">
              <input
                type="text"
                placeholder="文件夹名称"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateFolder();
                  if (e.key === 'Escape') { setShowNewFolder(false); setNewFolderName(''); }
                }}
                autoFocus
                className="w-full px-2 py-1 text-sm bg-paper border border-border-warm rounded placeholder:text-ink-muted/50 focus:outline-none focus:border-soft-orange/50"
              />
              <div className="flex gap-1 mt-1">
                <button
                  onClick={handleCreateFolder}
                  className="px-2 py-0.5 text-xs bg-soft-orange text-paper rounded hover:bg-soft-orange/90 transition-colors"
                >
                  创建
                </button>
                <button
                  onClick={() => { setShowNewFolder(false); setNewFolderName(''); }}
                  className="px-2 py-0.5 text-xs text-ink-muted hover:text-ink transition-colors"
                >
                  取消
                </button>
              </div>
            </div>
          )}

          <FolderTree folders={folders} />
        </div>

        <div className="px-3 pt-3 pb-1">
          <span className="text-xs font-medium text-ink-muted uppercase tracking-wider flex items-center gap-1.5 mb-1">
            <Tag size={12} />
            标签
          </span>
          <TagManager tags={tags} compact />
        </div>
      </div>

      <div className="px-4 py-3 border-t border-border-warm">
        <p className="text-[10px] text-ink-muted/50 text-center">QuillCraft v1.0</p>
      </div>
    </div>
  );
}
