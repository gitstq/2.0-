import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import EditorPage from './pages/EditorPage';
import NotesPage from './pages/NotesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<EditorPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
