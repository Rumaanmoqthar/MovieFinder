import React from 'react';

// --- Search Component ---
// Renders the search input bar.
function Search({ searchTerm, setSearchTerm }) {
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

// --- Movies Display Components ---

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

// Movies: Decides what content to render (spinner, error, grid, or empty state)
function Movies({ movies, isLoading, error }) {
    const hasMovies = movies?.length > 0;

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
}


// --- Main Home Component ---
export default function Home() {
    // State to hold the search term, movies, loading status, and errors
    const [searchTerm, setSearchTerm] = React.useState('batman');
    const [movies, setMovies] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState(null);

    // --- API Configuration ---
    const API_URL = `https://www.omdbapi.com/?apikey=thewdb`;

    // --- Data Fetching Function ---
    const searchMovies = React.useCallback(async (title) => {
        if (!title) {
            setMovies([]);
            setError(null);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_URL}&s=${title}`);
            const data = await response.json();

            if (data.Response === 'True') {
                const uniqueMovies = data.Search.filter((movie, index, self) =>
                    index === self.findIndex((m) => m.imdbID === movie.imdbID)
                );
                setMovies(uniqueMovies);
            } else {
                setMovies([]);
                setError(data.Error);
            }
        } catch (e) {
            setError('An error occurred while fetching data.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // --- Debounced Search Effect ---
    React.useEffect(() => {
        const timerId = setTimeout(() => {
            searchMovies(searchTerm);
        }, 500); // 500ms delay

        return () => clearTimeout(timerId);
    }, [searchTerm, searchMovies]);


    return (
        <div className="bg-gray-900 min-h-screen font-sans text-white">
            <header className="bg-gray-800 shadow-lg p-6">
                <div className="container mx-auto max-w-5xl flex justify-between items-center flex-wrap">
                    <h1 className="text-3xl font-bold text-yellow-400 tracking-wider mb-4 sm:mb-0">MovieFinder</h1>
                    <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </div>
            </header>

            <main className="container mx-auto p-4 md:p-8">
                <Movies movies={movies} isLoading={isLoading} error={error} />
            </main>

             <footer className="text-center p-4 text-gray-500 text-sm">
                <p>Powered by OMDb API</p>
            </footer>
        </div>
    );
}