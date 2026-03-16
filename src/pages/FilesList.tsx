import { NavLink } from "react-router-dom";

export default function FilesList() {
    return (
        <div className="flex flex-col gap-2 p-4">
            <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">My Files</div>
            {[1, 2, 3].map(i => (
                <NavLink
                    key={i}
                    to={`/files/file-${i}`}
                    className={({ isActive }) =>
                        `block p-2 rounded-md hover:bg-accent ${isActive ? "bg-accent" : ""}`
                    }
                >
                    File {i}.md
                </NavLink>
            ))}
        </div>
    );
}

