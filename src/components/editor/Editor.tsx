import { useState, useCallback, useRef, useEffect } from 'react';
import { api } from '../../api/client';
import type { Document } from '../../types';
import EditorToolbar from './EditorToolbar';
import MarkdownPreview from './MarkdownPreview';
import VersionHistory from '../versions/VersionHistory';

interface EditorProps {
  document: Document | null;
  onUpdate: (id: string, data: { title?: string; content?: string }) => void;
}

export default function Editor({ document, onUpdate }: EditorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [showVersions, setShowVersions] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!document) return;
    const content = e.target.value;
    onUpdate(document.id, { content });

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      setIsSaving(true);
      try {
        await api.updateDocument(document.id, { content });
      } catch {
        // silent fail for auto-save
      } finally {
        setIsSaving(false);
      }
    }, 1500);
  }, [document, onUpdate]);

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (!document) return;
    onUpdate(document.id, { title: e.target.value });
  }, [document, onUpdate]);

  const handleTitleBlur = useCallback(async () => {
    if (!document) return;
    try {
      await api.updateDocument(document.id, { title: document.title });
    } catch {
      // silent fail
    }
  }, [document]);

  const handleExportMarkdown = useCallback(async () => {
    if (!document) return;
    try {
      const result = await api.exportMarkdown(document.id);
      const blob = new Blob([result.content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.href = url;
      a.download = `${document.title || 'untitled'}.md`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // silent fail
    }
  }, [document]);

  const handleExportHtml = useCallback(async () => {
    if (!document) return;
    try {
      const result = await api.exportHtml(document.id);
      const blob = new Blob([result.content], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.href = url;
      a.download = `${document.title || 'untitled'}.html`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // silent fail
    }
  }, [document]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (document && textareaRef.current && !showPreview) {
      textareaRef.current.focus();
    }
  }, [document, showPreview]);

  if (!document) {
    return (
      <div className="flex-1 flex items-center justify-center paper-texture">
        <div className="text-center text-ink-muted/40">
          <p className="font-serif text-lg">选择一篇文档开始写作</p>
          <p className="text-sm mt-1">或创建新文档</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex-1 flex flex-col h-full ${focusMode ? 'focus-mode' : ''}`}>
      <EditorToolbar
        showPreview={showPreview}
        onTogglePreview={() => setShowPreview(prev => !prev)}
        showVersions={showVersions}
        onToggleVersions={() => setShowVersions(prev => !prev)}
        focusMode={focusMode}
        onToggleFocus={() => setFocusMode(prev => !prev)}
        onExportMarkdown={handleExportMarkdown}
        onExportHtml={handleExportHtml}
        isSaving={isSaving}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto paper-texture">
          <div className="max-w-3xl mx-auto px-8 py-6">
            <input
              type="text"
              value={document.title}
              onChange={handleTitleChange}
              onBlur={handleTitleBlur}
              placeholder="无标题文档"
              className="w-full font-serif text-2xl font-bold text-ink bg-transparent border-none outline-none placeholder:text-ink-muted/30 mb-4"
            />

            {showPreview ? (
              <MarkdownPreview content={document.content} />
            ) : (
              <textarea
                ref={textareaRef}
                value={document.content}
                onChange={handleContentChange}
                placeholder="开始写作..."
                className="editor-content w-full min-h-[60vh] bg-transparent border-none outline-none resize-none placeholder:text-ink-muted/30 text-base"
              />
            )}
          </div>
        </div>

        {showVersions && (
          <VersionHistory
            documentId={document.id}
            onClose={() => setShowVersions(false)}
          />
        )}
      </div>
    </div>
  );
}
