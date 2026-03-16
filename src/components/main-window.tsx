import React from "react";

export function MainWindow({ children }: { children?: React.ReactNode }) {
    return (
        <div className="flex-1 h-full">
            <h1>Main Window</h1>
            {children}
        </div>
    );
}
