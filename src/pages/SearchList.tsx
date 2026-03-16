import { NavLink } from "react-router-dom";
import { SidebarInput } from "@/components/ui/sidebar";

export default function SearchList() {
    return (
        <div className="flex flex-col gap-2 p-4">
            <SidebarInput placeholder="Type to search..." />
            <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">Search Results</div>
            {[1, 2, 3].map(i => (
                <NavLink
                    key={i}
                    to={`/search/result-${i}`}
                    className={({ isActive }: { isActive: boolean }) =>
                        `block p-2 rounded-md hover:bg-accent ${isActive ? "bg-accent" : ""}`
                    }
                >
                    Result {i}
                </NavLink>
            ))}
        </div>
    );
}