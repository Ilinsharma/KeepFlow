export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6">
        <div className="text-2xl font-bold">KeepFlow</div>
        <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg">
          Sign Up
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold mb-4">
          Turn Data Into Client Reports
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          AI-powered marketing reports that impress your clients and save you hours
        </p>
        <button className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-lg text-lg">
          Start Free Trial
        </button>
      </section>

      {/* Waitlist Form */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Join the Beta Waitlist</h2>
          <form className="flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20"
            />
            <button 
              type="submit"
              className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg"
            >
              Get Early Access
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}