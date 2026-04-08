import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS = [
  '#3B82F6',
  '#8B5CF6',
  '#EC4899',
  '#14B8A6',
  '#F59E0B',
  '#EF4444',
];

const trendingMovies = [
  'Inception',
  'Interstellar',
  'Avatar',
  'Spider-Man',
  'The Dark Knight',
  'Titanic',
];

function App() {
  const [movie, setMovie] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovie = async (movieName = movie) => {
    if (!movieName) return;

    setLoading(true);

    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/recommend/${movieName}`
      );

      setRecommendations(res.data);
      setMovie(movieName);
    } catch (err) {
      console.log(err);
      alert('Movie not found');
    }

    setLoading(false);
  };

  const fetchClusters = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:5000/clusters');
      setClusters(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchClusters();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#060B1F] text-white relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            CineMind AI
          </h1>

          <p className="text-slate-300 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Search any movie and get intelligent recommendations,
            predicted ratings, and genre clusters.
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 mb-10 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
            <input
              type="text"
              value={movie}
              onChange={(e) => setMovie(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchMovie()}
              placeholder="Search for a movie..."
              className="w-full md:w-[600px] px-6 py-5 rounded-2xl bg-white text-black text-lg outline-none"
            />

            <button
              onClick={() => searchMovie()}
              className="px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-all duration-300 font-bold text-lg shadow-lg"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>

          {/* Trending Quick Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {trendingMovies.map((movieName) => (
              <button
                key={movieName}
                onClick={() => searchMovie(movieName)}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-blue-600/40 transition text-sm md:text-base"
              >
                🔥 {movieName}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Empty State */}
        {recommendations.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-6">🎬</div>
            <h2 className="text-3xl font-bold mb-3">
              Ready to Discover Your Next Movie?
            </h2>
            <p className="text-slate-400 text-lg">
              Try searching for Inception, Spider-Man, Interstellar, or Avatar.
            </p>
          </motion.div>
        )}

        {/* Recommendation Cards */}
        {recommendations.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-bold">Recommended For You</h2>
              <div className="text-slate-400">
                Based on{' '}
                <span className="text-white font-semibold">{movie}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {recommendations.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ scale: 1.04 }}
                  className="group bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl"
                >
                  {/* Poster */}
                  <div className="relative h-72 overflow-hidden">
                    {item.poster ? (
                      <img
                        src={item.poster}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-6xl">
                        🍿
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <h3 className="text-2xl font-bold leading-tight max-w-[75%]">
                        {item.title}
                      </h3>

                      <div className="px-3 py-1 rounded-full bg-purple-600/70 text-xs font-semibold border border-purple-400/40 backdrop-blur-md">
                        {item.cluster}
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-5">
                    {/* Popularity */}
                    <div>
                      <div className="flex justify-between mb-2 text-slate-300">
                        <span>Popularity</span>
                        <span>{item.popularity?.toFixed(1)}</span>
                      </div>

                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                          style={{
                            width: `${Math.min(item.popularity || 0, 100)}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Ratings */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/10">
                        <div className="text-slate-400 text-sm mb-1">
                          Actual Rating
                        </div>
                        <div className="text-yellow-400 text-2xl font-bold">
                          ⭐ {item.actual_rating}
                        </div>
                      </div>

                      <div className="bg-white/5 rounded-2xl p-4 text-center border border-white/10">
                        <div className="text-slate-400 text-sm mb-1">
                          Predicted
                        </div>
                        <div className="text-green-400 text-2xl font-bold">
                          {item.predicted_rating}
                        </div>
                      </div>
                    </div>

                    {/* Recommendation Badge */}
                    <div>
                      <div
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold ${
                          item.liked === 'Yes'
                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}
                      >
                        {item.liked === 'Yes'
                          ? '💚 Recommended For You'
                          : '❌ Maybe Skip'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Cluster Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            Genre Cluster Distribution
          </h2>

          <div className="h-[420px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clusters}
                  dataKey="movies"
                  nameKey="name"
                  outerRadius={150}
                  label
                >
                  {clusters.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;