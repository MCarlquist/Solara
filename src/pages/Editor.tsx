import { useState } from "react";
import { SerializedEditorState } from "lexical"
import { Editor } from "@/components/editor/editor"
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";


function App() {

    const initialValue = {
        root: {
            children: [
                {
                    children: [
                        {
                            detail: 0,
                            format: 0,
                            mode: "normal",
                            style: "",
                            text: "Hello World 🚀",
                            type: "text",
                            version: 1,
                        },
                    ],
                    direction: "ltr",
                    format: "",
                    indent: 0,
                    type: "paragraph",
                    version: 1,
                },
            ],
            direction: "ltr",
            format: "",
            indent: 0,
            type: "root",
            version: 1,
        },
    } as unknown as SerializedEditorState

    const [editorState, setEditorState] =
        useState<SerializedEditorState>(initialValue)

    return (
        <main className="relative flex flex-col items-center justify-center min-h-screen p-12 text-center">
            <div className="absolute top-4 right-4">
                <ModeToggle />
            </div>
            <h1 className="text-4xl font-bold mb-8 tracking-tight">Welcome to Solara</h1>
            <Editor
                editorSerializedState={editorState}
                onSerializedChange={(value) => setEditorState(value)}
            />
        </main>
    );
}

export default App;