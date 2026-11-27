import { toast } from 'react-toastify';

const YourStack = ({ stack, onRemove, onRemoveAll }) => {
  const handleRemoveAll = () => {
    if (stack.length === 0) return;
    onRemoveAll();
    toast.info('All technologies removed from your stack!', {
      position: 'top-right',
      autoClose: 2500,
    });
  };

  return (
    <aside className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4 h-fit sticky top-20">
      {/* Header */}
      <div>
        <h2 className="text-white font-bold text-xl mb-1">Your Stack</h2>
        <p className="text-gray-400 text-sm">
          {stack.length > 0
            ? `${stack.length} ${stack.length === 1 ? 'Technology' : 'Technologies'} Selected`
            : '0 Technology Selected'}
        </p>
      </div>

      {/* Stack Items or Empty State */}
      <div className="flex flex-col gap-3 min-h-[120px]">
        {stack.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm font-medium">No technologies added yet</p>
            <p className="text-gray-600 text-xs mt-1">Click "Add to Stack" to get started</p>
          </div>
        ) : (
          stack.map((tech) => (
            <div
              key={tech.id}
              className="flex items-center justify-between gap-3 bg-gray-800 rounded-xl p-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gray-700 flex items-center justify-center p-1.5 flex-shrink-0">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-6 h-6 object-contain"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${tech.name}&background=374151&color=fff&size=24`;
                    }}
                  />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{tech.name}</p>
                  <p className="text-gray-400 text-xs">{tech.category}</p>
                </div>
              </div>
              <button
                onClick={() => onRemove(tech.id)}
                className="text-gray-500 hover:text-red-400 transition-colors duration-200 p-1 rounded-lg hover:bg-red-500/10 flex-shrink-0"
                aria-label={`Remove ${tech.name}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Remove All Button */}
      {stack.length > 0 && (
        <button
          onClick={handleRemoveAll}
          className="mt-2 w-full py-2.5 rounded-xl text-sm font-semibold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
        >
          Remove All
        </button>
      )}
    </aside>
  );
};

export default YourStack;
