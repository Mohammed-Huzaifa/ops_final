export default function SolutionLayout1({ locale, slug }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          <header className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              Solution Layout 1
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Standard layout for {slug}
            </p>
          </header>
          
          <section className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Overview</h2>
              <p className="text-gray-600">
                This is the standard solution layout providing a clean and simple presentation.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <p className="text-gray-600">Feature image or content area</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}