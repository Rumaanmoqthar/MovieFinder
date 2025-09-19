import React from 'react';

// --- UI Sub-Components ---

// MovieCard: Displays a single movie's details
const MovieCard = ({ movie }) => {
    const placeholderImage = 'https://placehold.co/300x445/1f2937/374151?text=No+Poster';
    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : placeholderImage}
                alt={`${movie.Title} Poster`}
                className="w-full h-auto object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = placeholderImage; }}
            />
            <div className="p-4">
                <p className="text-xs text-yellow-400">{movie.Type}</p>
                <h3 className="text-lg font-semibold truncate" title={movie.Title}>{movie.Title}</h3>
                <p className="text-gray-400">{movie.Year}</p>
            </div>
        </div>
    );
};

// LoadingSpinner: Shown during data fetch
const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-yellow-400"></div>
    </div>
);

// ErrorMessage: Shown when an API or network error occurs
const ErrorMessage = ({ message }) => (
    <div className="text-center bg-red-900/50 border border-red-700 text-red-300 p-6 rounded-lg max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-2">Oops!</h2>
        <p>{message}</p>
    </div>
);

// EmptyState: Shown when there are no movies to display
const EmptyState = () => (
     <div className="text-center text-gray-500 h-64 flex flex-col justify-center items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-4"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        <h2 className="text-2xl font-semibold">No Movies Found</h2>
        <p>Try a different search term to find movies.</p>
    </div>
);


// --- Main Movies Component ---
export default function Movies({ movies, isLoading, error }) {
    const hasMovies = movies?.length > 0;

    const renderContent = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (error) {
            return <ErrorMessage message={error} />;
        }
        if (hasMovies) {
            return (
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            );
        }
        return <EmptyState />;
    };

    return <>{renderContent()}</>;
}