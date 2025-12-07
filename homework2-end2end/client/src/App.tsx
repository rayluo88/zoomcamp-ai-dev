import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import CodeEditor from './components/CodeEditor';
import OutputConsole from './components/OutputConsole';
import { useCodeExecutor } from './hooks/useCodeExecutor';
import './App.css';

function App() {
  const [language, setLanguage] = useState<"javascript" | "python">("javascript");
  const editorRef = useRef<any>(null);
  const { runCode, output, isError, isLoading } = useCodeExecutor();

  const handleRun = () => {
    if (editorRef.current) {
      const code = editorRef.current.getValue();
      runCode(language, code);
    }
  };

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-900 text-white overflow-hidden">
      <header className="p-4 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
        <h1 className="text-xl font-bold">Zoomcamp AI Dev - Pair Programming</h1>
        <div className="flex items-center gap-4">
          <select
            className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={language}
            onChange={(e) => setLanguage(e.target.value as "javascript" | "python")}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>
          <button
            onClick={handleRun}
            disabled={isLoading}
            className={`flex items-center gap-2 px-4 py-1 rounded font-semibold transition-colors ${isLoading
                ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
          >
            <Play size={16} />
            {isLoading ? 'Running...' : 'Run'}
          </button>
        </div>
      </header>
      <main className="flex-1 overflow-hidden flex">
        <div className="flex-1">
          <CodeEditor
            language={language}
            onMount={handleEditorDidMount}
          />
        </div>
        <div className="w-1/3 h-full">
          <OutputConsole output={output} isError={isError} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}

export default App;
