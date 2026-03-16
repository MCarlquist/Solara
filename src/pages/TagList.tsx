import { NavLink } from "react-router-dom";

export default function TagList() {
    return (
        <div className="flex flex-wrap gap-2 p-4">
            {["Lyrics", "Chords", "Drafts"].map(tag => (
                <NavLink
                    key={tag}
                    to={`/tags/${tag.toLowerCase()}`}
                    className="px-2 py-1 rounded-full bg-secondary text-xs hover:bg-secondary/80"
                >
                    #{tag}
                </NavLink>
            ))}
        </div>
    );
}
