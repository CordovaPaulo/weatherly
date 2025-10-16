'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e?: React.FormEvent) => {
        e?.preventDefault();
        const q = query.trim();
        if (!q) return;
        // navigate to the weather page with the query as a search param
        router.push(`/students/weather?query=${encodeURIComponent(q)}`);
    }

    return (
        <form onSubmit={handleSearch} className="flex justify-center mb-0 w-full max-w-md mx-auto">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="p-2 rounded-md border border-gray-300 w-full"
                placeholder="Search for weather..."
            />
            <button
                type="submit"
                className="ml-2 p-2 bg-sky-500 text-white rounded-md hover:bg-sky-600"
            >
                Search
            </button>
        </form>
    )
}