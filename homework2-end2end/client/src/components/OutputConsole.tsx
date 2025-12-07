import { Terminal, XCircle } from "lucide-react";

interface OutputConsoleProps {
    output: string[];
    isError?: boolean;
    isLoading?: boolean;
}

const OutputConsole: React.FC<OutputConsoleProps> = ({ output, isError, isLoading }) => {
    return (
        <div className="h-full flex flex-col bg-black text-gray-300 font-mono text-sm border-l border-gray-700">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                <div className="flex items-center gap-2">
                    <Terminal size={16} />
                    <span className="font-semibold">Console Output</span>
                </div>
                {isError && <XCircle size={16} className="text-red-500" />}
            </div>
            <div className="flex-1 p-4 overflow-auto">
                {isLoading ? (
                    <div className="animate-pulse">Running code...</div>
                ) : output.length === 0 ? (
                    <div className="text-gray-500 italic">Run code to see output</div>
                ) : (
                    output.map((line, i) => (
                        <div key={i} className={`whitespace-pre-wrap ${isError ? "text-red-400" : ""}`}>
                            {line}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default OutputConsole;
