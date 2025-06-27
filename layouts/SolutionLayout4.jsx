export default function SolutionLayout4({ locale, slug }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Solution Layout 4
          </h1>
          <p className="text-xl text-gray-600">Case study layout for {slug}</p>
        </header>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-8">
            <h2 className="text-2xl font-bold mb-2">Customer Success Story</h2>
            <p className="text-blue-100">How Company X transformed their business</p>
          </div>
          
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">85%</div>
                <p className="text-gray-600">Increase in efficiency</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">$2.5M</div>
                <p className="text-gray-600">Annual savings</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">6 mo</div>
                <p className="text-gray-600">ROI timeline</p>
              </div>
            </div>
            
            <section className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">The Challenge</h3>
                <p className="text-gray-600">
                  Company X was facing significant challenges with their existing infrastructure,
                  leading to inefficiencies and increased operational costs.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">The Solution</h3>
                <p className="text-gray-600">
                  By implementing our comprehensive solution, Company X was able to streamline
                  their operations and achieve remarkable results.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3">The Results</h3>
                <p className="text-gray-600">
                  The transformation led to significant improvements across all key metrics,
                  exceeding initial projections.
                </p>
              </div>
            </section>
            
            <div className="mt-8 p-6 bg-gray-100 rounded-lg">
              <blockquote className="text-lg italic text-gray-700">
                "This solution has completely transformed how we operate. The results speak for themselves."
              </blockquote>
              <p className="mt-2 text-gray-600">- John Doe, CTO at Company X</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}