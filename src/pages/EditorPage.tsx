import { useState, useCallback } from 'react';
import { useDocuments } from '../hooks/useDocuments';
import Editor from '../components/editor/Editor';
import DocumentList from '../components/documents/DocumentList';
import Modal from '../components/common/Modal';

export default function EditorPage() {
  const {
    documents,
    currentDocument,
    setCurrentDocument,
    fetchDocument,
    createDocument,
    updateDocument,
    deleteDocument,
  } = useDocuments();

  const [showNewDoc, setShowNewDoc] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');

  const handleCreateDocument = useCallback(async () => {
    setShowNewDoc(true);
  }, []);

  const handleConfirmCreate = useCallback(async () => {
    if (!newDocTitle.trim()) return;
    const doc = await createDocument({
      title: newDocTitle.trim(),
      content: '',
    });
    if (doc) {
      setCurrentDocument(doc);
    }
    setNewDocTitle('');
    setShowNewDoc(false);
  }, [newDocTitle, createDocument, setCurrentDocument]);

  const handleSelectDocument = useCallback(async (doc: typeof documents[0]) => {
    await fetchDocument(doc.id);
  }, [fetchDocument]);

  const handleUpdateDocument = useCallback(async (id: string, data: { title?: string; content?: string }) => {
    await updateDocument(id, data);
  }, [updateDocument]);

  const handleDeleteDocument = useCallback(async (id: string) => {
    await deleteDocument(id);
  }, [deleteDocument]);

  return (
    <div className="flex h-full">
      <DocumentList
        documents={documents}
        currentDocumentId={currentDocument?.id}
        onSelectDocument={handleSelectDocument}
        onCreateDocument={handleCreateDocument}
        onDeleteDocument={handleDeleteDocument}
      />

      <Editor
        document={currentDocument}
        onUpdate={handleUpdateDocument}
      />

      <Modal
        isOpen={showNewDoc}
        onClose={() => { setShowNewDoc(false); setNewDocTitle(''); }}
        title="新建文档"
      >
        <input
          type="text"
          placeholder="文档标题"
          value={newDocTitle}
          onChange={(e) => setNewDocTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleConfirmCreate();
            if (e.key === 'Escape') { setShowNewDoc(false); setNewDocTitle(''); }
          }}
          autoFocus
          className="w-full px-3 py-2 text-sm bg-cream/60 border border-border-warm rounded-md placeholder:text-ink-muted/40 focus:outline-none focus:border-soft-orange/50"
        />
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => { setShowNewDoc(false); setNewDocTitle(''); }}
            className="px-3 py-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirmCreate}
            className="px-4 py-1.5 text-sm bg-soft-orange text-paper rounded-md hover:bg-soft-orange/90 transition-colors"
          >
            创建
          </button>
        </div>
      </Modal>
    </div>
  );
}
