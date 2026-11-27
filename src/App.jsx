import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechGrid from './components/TechGrid';
import YourStack from './components/YourStack';
import Footer from './components/Footer';

function App() {
  const [technologies, setTechnologies] = useState([]);
  const [stack, setStack] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate async fetch with a brief delay so loading state is visible
    const timer = setTimeout(async () => {
      try {
        const response = await fetch('/technologies.json');
        const data = await response.json();
        setTechnologies(data);
      } catch (error) {
        console.error('Failed to load technologies:', error);
        toast.error('Failed to load technologies. Please refresh.');
      } finally {
        setLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const handleAddToStack = (tech) => {
    setStack((prev) => [...prev, tech]);
  };

  const handleRemove = (techId) => {
    const removed = stack.find((t) => t.id === techId);
    setStack((prev) => prev.filter((t) => t.id !== techId));
    if (removed) {
      toast.error(`${removed.name} removed from your stack.`, {
        position: 'top-right',
        autoClose: 2500,
      });
    }
  };

  const handleRemoveAll = () => {
    setStack([]);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <ToastContainer theme="dark" />
      <Navbar />
      <Hero />

      {/* Technologies Section */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 flex-1">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Explore{' '}
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-violet-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Browse our curated collection of developer tools and frameworks. Add them to your stack to build your perfect setup.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-12 h-12 rounded-full border-4 border-gray-700 border-t-pink-500 animate-spin" />
            <p className="text-gray-400 text-sm">Loading technologies...</p>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <TechGrid
                technologies={technologies}
                stack={stack}
                onAdd={handleAddToStack}
              />
            </div>
            <div className="w-full lg:w-80 xl:w-96">
              <YourStack
                stack={stack}
                onRemove={handleRemove}
                onRemoveAll={handleRemoveAll}
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
