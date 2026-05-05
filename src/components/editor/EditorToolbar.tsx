import {
  Eye,
  EyeOff,
  History,
  Maximize2,
  Minimize2,
  Download,
  FileText,
  FileCode,
  Loader2,
} from 'lucide-react';

interface EditorToolbarProps {
  showPreview: boolean;
  onTogglePreview: () => void;
  showVersions: boolean;
  onToggleVersions: () => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  onExportMarkdown: () => void;
  onExportHtml: () => void;
  isSaving: boolean;
}

export default function EditorToolbar({
  showPreview,
  onTogglePreview,
  showVersions,
  onToggleVersions,
  focusMode,
  onToggleFocus,
  onExportMarkdown,
  onExportHtml,
  isSaving,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-border-warm bg-paper/50">
      <div className="flex items-center gap-1">
        <button
          onClick={onTogglePreview}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs transition-colors ${
            showPreview
              ? 'bg-soft-orange/10 text-soft-orange'
              : 'text-ink-muted hover:text-ink hover:bg-cream'
          }`}
          title={showPreview ? '编辑模式' : '预览模式'}
        >
          {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{showPreview ? '编辑' : '预览'}</span>
        </button>

        <div className="w-px h-4 bg-border-warm mx-1" />

        <button
          onClick={onToggleFocus}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs transition-colors ${
            focusMode
              ? 'bg-soft-orange/10 text-soft-orange'
              : 'text-ink-muted hover:text-ink hover:bg-cream'
          }`}
          title={focusMode ? '退出专注模式' : '专注模式'}
        >
          {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          <span>专注</span>
        </button>

        <button
          onClick={onToggleVersions}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs transition-colors ${
            showVersions
              ? 'bg-soft-orange/10 text-soft-orange'
              : 'text-ink-muted hover:text-ink hover:bg-cream'
          }`}
          title="版本历史"
        >
          <History size={14} />
          <span>版本</span>
        </button>
      </div>

      <div className="flex items-center gap-1">
        {isSaving && (
          <span className="flex items-center gap-1 text-xs text-ink-muted mr-2">
            <Loader2 size={12} className="animate-spin" />
            保存中
          </span>
        )}

        <button
          onClick={onExportMarkdown}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs text-ink-muted hover:text-ink hover:bg-cream transition-colors"
          title="导出 Markdown"
        >
          <FileText size={14} />
          <span>MD</span>
        </button>

        <button
          onClick={onExportHtml}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs text-ink-muted hover:text-ink hover:bg-cream transition-colors"
          title="导出 HTML"
        >
          <FileCode size={14} />
          <span>HTML</span>
        </button>

        <button
          onClick={onExportMarkdown}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs text-ink-muted hover:text-ink hover:bg-cream transition-colors"
          title="下载"
        >
          <Download size={14} />
        </button>
      </div>
    </div>
  );
}
