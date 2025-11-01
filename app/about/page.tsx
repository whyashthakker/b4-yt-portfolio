export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-semibold text-gray-900">
              <a href="/" className="hover:text-coral transition-colors">Yash Thakker</a>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-600 hover:text-coral transition-colors">Home</a>
              <a href="/about" className="text-coral font-medium">About</a>
              <a href="/#products" className="text-gray-600 hover:text-coral transition-colors">Products</a>
              <a href="/#background" className="text-gray-600 hover:text-coral transition-colors">Background</a>
              <a href="/#contact" className="text-gray-600 hover:text-coral transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* About Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Me</h1>
          <div className="w-20 h-1 bg-coral mx-auto"></div>
        </div>
        
        <div className="prose prose-lg prose-gray max-w-none">
          <p className="text-xl text-gray-700 leading-relaxed">
            I'm passionate about making artificial intelligence accessible to everyone through education and innovative product development. As an AI instructor and product leader, I've dedicated my career to bridging the gap between complex machine learning concepts and practical, real-world applications. With over 50,000 students taught and multiple successful AI products launched, I believe that the future of technology lies not just in building powerful AI systems, but in empowering people to understand, use, and shape these technologies responsibly. My approach combines deep technical expertise with a genuine commitment to clear communication and inclusive learning environments.
          </p>
        </div>

        <div className="mt-12 text-center">
          <a 
            href="/#contact" 
            className="inline-flex items-center px-8 py-4 bg-coral text-white font-medium rounded-full hover:bg-coral/90 transition-colors"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </div>
  );
}