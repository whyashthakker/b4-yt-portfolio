import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-semibold text-gray-900">Yash Thakker</div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-600 hover:text-coral transition-colors">Home</a>
              <a href="#about" className="text-gray-600 hover:text-coral transition-colors">About</a>
              <a href="#products" className="text-gray-600 hover:text-coral transition-colors">Products</a>
              <a href="#background" className="text-gray-600 hover:text-coral transition-colors">Background</a>
              <a href="#contact" className="text-gray-600 hover:text-coral transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Left Column - Profile */}
          <div className="lg:col-span-2 space-y-8">
            <div id="home" className="text-center lg:text-left">
              <div className="w-32 h-32 mx-auto lg:mx-0 mb-6 rounded-full overflow-hidden">
                <Image
                  src="/images/yash-photo.png"
                  alt="Yash Thakker"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Yash Thakker</h1>
              <p className="text-xl text-coral font-medium mb-6">AI Instructor & Product Leader</p>
              
              {/* Core Expertise Grid */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                  <div className="text-sm font-medium text-gray-600">Machine Learning</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                  <div className="text-sm font-medium text-gray-600">Product Strategy</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                  <div className="text-sm font-medium text-gray-600">AI Education</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                  <div className="text-sm font-medium text-gray-600">Team Leadership</div>
                </div>
              </div>

              <a 
                href="#contact" 
                className="inline-flex items-center px-6 py-3 bg-coral text-white font-medium rounded-full hover:bg-coral/90 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-3 space-y-16">
            
            {/* About Section */}
            <section id="about">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-lg text-gray-700 mb-4">
                  I'm passionate about making AI accessible to everyone. As an AI instructor and product leader, 
                  I've helped thousands of students understand machine learning concepts and built products that 
                  democratize AI education.
                </p>
                <p className="text-gray-600">
                  My work focuses on bridging the gap between complex AI concepts and practical implementation, 
                  ensuring that learning is both comprehensive and engaging.
                </p>
              </div>
            </section>

            {/* Products Built Section */}
            <section id="products">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Products Built</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Learning Platform</h3>
                  <p className="text-gray-600 mb-3">Interactive platform for machine learning education</p>
                  <div className="text-sm text-coral font-medium">10,000+ active users</div>
                </div>
                <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">ML Course Series</h3>
                  <p className="text-gray-600 mb-3">Comprehensive machine learning curriculum</p>
                  <div className="text-sm text-coral font-medium">25,000+ students enrolled</div>
                </div>
              </div>
            </section>

            {/* Professional Background */}
            <section id="background">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Background</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-coral pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">AI Product Leader</h3>
                  <p className="text-coral font-medium">Current</p>
                  <p className="text-gray-600 mt-2">
                    Leading product strategy and development for AI-powered educational tools, 
                    focusing on user experience and learning outcomes.
                  </p>
                </div>
                <div className="border-l-4 border-gray-300 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">Senior ML Engineer</h3>
                  <p className="text-gray-500 font-medium">Previous Role</p>
                  <p className="text-gray-600 mt-2">
                    Developed scalable machine learning systems and mentored junior engineers 
                    in best practices for ML model deployment.
                  </p>
                </div>
              </div>
            </section>

            {/* Teaching & Education */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Teaching & Education</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-coral mb-2">50K+</div>
                  <p className="text-gray-600">Students Taught</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-coral mb-2">100+</div>
                  <p className="text-gray-600">Hours of Content</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-coral mb-2">4.8/5</div>
                  <p className="text-gray-600">Average Rating</p>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-white p-8 rounded-lg border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Let's Connect</h2>
              <p className="text-gray-600 mb-6">
                Interested in collaboration, learning opportunities, or just want to chat about AI? 
                I'd love to hear from you.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="mailto:hello@goyashy.com" 
                  className="inline-flex items-center px-6 py-3 bg-coral text-white font-medium rounded-full hover:bg-coral/90 transition-colors"
                >
                  Email Me
                </a>
                <a 
                  href="https://linkedin.com/in/yashthakker" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://twitter.com/goyashy" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors"
                >
                  Twitter
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
