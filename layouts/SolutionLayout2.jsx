export default function SolutionLayout2({ locale, slug }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Solution Layout 2
          </h1>
          <p className="text-xl text-gray-600">Feature-focused layout for {slug}</p>
        </header>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-3">Feature 1</h3>
            <p className="text-gray-600">Description of feature one</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-3">Feature 2</h3>
            <p className="text-gray-600">Description of feature two</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-3">Feature 3</h3>
            <p className="text-gray-600">Description of feature three</p>
          </div>
        </div>
        
        <section className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4">Key Benefits</h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Benefit one of this solution
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Benefit two of this solution
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Benefit three of this solution
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}