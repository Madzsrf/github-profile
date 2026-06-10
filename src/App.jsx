import { useState } from 'react';
import ProfileCard from './ProfileCard';

function App() {
  const [username, setUsername] = useState('');
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGitHubUser = async (searchTarget) => {
    setIsLoading(true);
    setError(null);
    setProfileData(null);

    try {
      const response = await fetch(`https://api.github.com/users/${searchTarget}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Target profile not found in database.');
        }
        throw new Error('Connection failed or rate limit exceeded.');
      }

      const data = await response.json();
      setProfileData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    fetchGitHubUser(username.trim());
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-top pt-20 px-4">
      <div className="max-w-md w-full text-center space-y-6">
        
        <header className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-wider text-emerald-400 uppercase font-mono">
            GitHub Agent
          </h1>
          <p className="text-xs tracking-widest text-neutral-400 uppercase font-medium">
            The Tracker for GitHub
          </p>
        </header>

        <form onSubmit={handleSearch} className="flex gap-2 bg-neutral-900 p-2 rounded-lg shadow-2xl border border-neutral-800 focus-within:border-emerald-500/50 transition-colors duration-200">
          <input
            type="text"
            placeholder="Enter target username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-transparent px-4 py-2 text-neutral-100 placeholder-neutral-600 focus:outline-none font-mono text-sm disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-800 disabled:text-neutral-600 text-neutral-950 font-mono font-bold text-xs uppercase tracking-wider px-5 py-2 rounded-md transition-colors duration-200 shadow-lg shadow-emerald-900/20"
          >
            {isLoading ? 'Tracking...' : 'Track'}
          </button>
        </form>

        {isLoading && (
          <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-8 flex flex-col items-center justify-center space-y-3 font-mono">
            <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin"></div>
            <p className="text-xs text-emerald-400/80 tracking-widest uppercase animate-pulse">
              Scanning database logs...
            </p>
          </div>
        )}

        {error && (
          <div className="w-full bg-red-950/20 border border-red-900/50 rounded-xl p-4 text-left font-mono flex items-start gap-3">
            <span className="text-red-400 font-bold">[ERROR]</span>
            <p className="text-xs text-red-300 leading-relaxed pt-0.5">
              {error} Please check the spelling and try again.
            </p>
          </div>
        )}

        {!isLoading && !error && <ProfileCard data={profileData} />}

      </div>
    </div>
  );
}

export default App;