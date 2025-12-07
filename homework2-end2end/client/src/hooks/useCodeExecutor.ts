import { useState, useCallback, useRef } from "react";

// Pyodide types (simplified)
declare global {
    interface Window {
        loadPyodide: (config: { indexURL: string }) => Promise<any>;
        pyodide: any;
    }
}

export const useCodeExecutor = () => {
    const [output, setOutput] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    // Store pyodide instance ref
    const pyodideRef = useRef<any>(null);

    const executeJavaScript = (code: string) => {
        setIsLoading(true);
        setIsError(false);
        setOutput([]);

        // Create a worker to run safe(r) JS
        const workerCode = `
            self.onmessage = function(e) {
                const logs = [];
                const originalLog = console.log;
                console.log = (...args) => {
                    logs.push(args.map(a => String(a)).join(' '));
                };
                
                try {
                    // Eval the code
                    // Function constructor is slightly safer than direct eval but still allows arbitrary execution
                    const result = new Function(e.data)();
                    if (result !== undefined) {
                      logs.push(String(result));
                    }
                    self.postMessage({ type: 'success', logs });
                } catch (err) {
                    self.postMessage({ type: 'error', error: err.toString() });
                }
            };
        `;

        const blob = new Blob([workerCode], { type: "application/javascript" });
        const worker = new Worker(URL.createObjectURL(blob));

        worker.onmessage = (e) => {
            if (e.data.type === 'success') {
                setOutput(e.data.logs);
            } else {
                setIsError(true);
                setOutput([e.data.error]);
            }
            setIsLoading(false);
            worker.terminate();
        };

        worker.onerror = (err) => {
            setIsError(true);
            setOutput([err.message]);
            setIsLoading(false);
            worker.terminate();
        };

        worker.postMessage(code);

        // Timeout safety
        setTimeout(() => {
            if (isLoading) {
                worker.terminate();
                setIsError(true);
                setOutput(["Execution timed out (5s limit)"]);
                setIsLoading(false);
            }
        }, 5000);
    };

    const loadPyodideInstance = async () => {
        if (pyodideRef.current) return pyodideRef.current;

        // Load Pyodide script if not present
        if (!window.loadPyodide) {
            const script = document.createElement('script');
            script.src = "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js";
            document.body.appendChild(script);
            await new Promise((resolve) => script.onload = resolve);
        }

        const pyodide = await window.loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/"
        });

        // Setup stdout capture
        pyodide.setStdout({
            batched: () => {
                // handle in run function if possible or global buffer
            }
        });

        pyodideRef.current = pyodide;
        return pyodide;
    };

    const executePython = async (code: string) => {
        setIsLoading(true);
        setIsError(false);
        setOutput([]);

        try {
            const pyodide = await loadPyodideInstance();

            // Capture stdout
            const logs: string[] = [];
            pyodide.setStdout({
                batched: (msg: string) => logs.push(msg)
            });

            await pyodide.runPythonAsync(code);
            setOutput(logs);
        } catch (err: any) {
            setIsError(true);
            setOutput([err.toString()]);
        } finally {
            setIsLoading(false);
        }
    };

    const runCode = useCallback((language: "javascript" | "python", code: string) => {
        if (!code.trim()) return;

        if (language === "javascript") {
            executeJavaScript(code);
        } else {
            executePython(code);
        }
    }, []);

    return { runCode, output, isError, isLoading };
};
