import bannerImg from '../assets/banner-stack.png';

const Hero = () => {
  return (
    <section className="relative bg-gray-950 overflow-hidden py-16 md:py-24">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Build Your Perfect{' '}
              <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-violet-500 bg-clip-text text-transparent">
                Dev Stack
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl">
              Discover, compare, and curate the best developer technologies. Create your personalized development stack and build amazing things.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#technologies"
                className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 hover:opacity-90 transition-opacity duration-200 text-center"
              >
                Explore Technologies
              </a>
              <a
                href="#"
                className="px-6 py-3 rounded-lg font-semibold text-gray-300 border border-gray-600 hover:border-gray-400 hover:text-white transition-colors duration-200 text-center"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src={bannerImg}
              alt="Dev Stack Builder"
              className="w-full max-w-sm md:max-w-md rounded-2xl object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
