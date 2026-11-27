const difficultyColors = {
  'Beginner-Friendly': 'bg-green-500/20 text-green-400 border border-green-500/30',
  'Intermediate': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  'Advanced': 'bg-red-500/20 text-red-400 border border-red-500/30',
};

const categoryColors = {
  Frontend: 'bg-blue-500/20 text-blue-400',
  Backend: 'bg-purple-500/20 text-purple-400',
  Database: 'bg-cyan-500/20 text-cyan-400',
  Language: 'bg-orange-500/20 text-orange-400',
  Styling: 'bg-pink-500/20 text-pink-400',
  DevOps: 'bg-teal-500/20 text-teal-400',
  Tools: 'bg-gray-500/20 text-gray-400',
};

const TechCard = ({ tech, onAdd, isAdded }) => {
  const { name, category, description, icon, rating, difficulty, badge } = tech;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:shadow-black/30">
      {/* Top Row: Icon + Badge */}
      <div className="flex items-start justify-between">
        <div className="w-14 h-14 rounded-xl bg-gray-800 flex items-center justify-center p-2">
          <img
            src={icon}
            alt={name}
            className="w-10 h-10 object-contain"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${name}&background=374151&color=fff&size=40`;
            }}
          />
        </div>
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-violet-600/20 text-pink-300 border border-pink-500/30">
          {badge}
        </span>
      </div>

      {/* Name & Description */}
      <div>
        <h3 className="text-white font-bold text-lg mb-1">{name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{description}</p>
      </div>

      {/* Category + Difficulty */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`px-2 py-1 text-xs font-medium rounded-md ${categoryColors[category] || 'bg-gray-700 text-gray-300'}`}>
          {category}
        </span>
        <span className={`px-2 py-1 text-xs font-medium rounded-md ${difficultyColors[difficulty] || 'bg-gray-700 text-gray-300'}`}>
          {difficulty}
        </span>
      </div>

      {/* Rating + Button */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1">
          <span className="text-yellow-400">★</span>
          <span className="text-white font-semibold text-sm">{rating.toFixed(1)}</span>
        </div>
        <button
          onClick={() => onAdd(tech)}
          disabled={isAdded}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            isAdded
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 text-white hover:opacity-90 cursor-pointer'
          }`}
        >
          {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
        </button>
      </div>
    </div>
  );
};

export default TechCard;
