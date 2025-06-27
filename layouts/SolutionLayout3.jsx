export default function SolutionLayout3({ locale, slug }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Solution Layout 3
          </h1>
          <p className="text-xl text-gray-600">Comparison layout for {slug}</p>
        </header>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left p-4">Feature</th>
                <th className="text-center p-4">Basic</th>
                <th className="text-center p-4">Professional</th>
                <th className="text-center p-4">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="p-4 font-medium">Users</td>
                <td className="text-center p-4">Up to 10</td>
                <td className="text-center p-4">Up to 100</td>
                <td className="text-center p-4">Unlimited</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-4 font-medium">Storage</td>
                <td className="text-center p-4">10 GB</td>
                <td className="text-center p-4">100 GB</td>
                <td className="text-center p-4">Unlimited</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-4 font-medium">Support</td>
                <td className="text-center p-4">Email</td>
                <td className="text-center p-4">Priority Email</td>
                <td className="text-center p-4">24/7 Phone & Email</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="p-4 font-medium">Custom Integrations</td>
                <td className="text-center p-4">-</td>
                <td className="text-center p-4">Limited</td>
                <td className="text-center p-4">Full</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}