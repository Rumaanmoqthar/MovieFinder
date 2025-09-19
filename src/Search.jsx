import React from 'react';

export default function Search({ searchTerm, setSearchTerm }) {
    return (
        <div className="flex rounded-lg overflow-hidden w-full max-w-sm">
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for movies..."
                className="w-full bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-shadow"
            />
        </div>
    );
}