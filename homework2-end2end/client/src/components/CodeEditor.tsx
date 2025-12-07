import Editor from "@monaco-editor/react";

interface CodeEditorProps {
    language: "javascript" | "python";
    theme?: "vs-dark" | "light";
    onMount?: (editor: any) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ language, theme = "vs-dark", onMount }) => {
    return (
        <div className="w-full h-full">
            <Editor
                height="90vh"
                defaultLanguage="javascript"
                language={language}
                theme={theme}
                defaultValue="// Start coding here..."
                onMount={onMount}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: "on",
                }}
            />
        </div>
    );
};

export default CodeEditor;
