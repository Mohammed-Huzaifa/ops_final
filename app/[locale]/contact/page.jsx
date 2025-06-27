import ContactForm from '../../../components/ContactForm'

export default function ContactPage({ params }) {
  const { locale } = params
  
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
        <ContactForm locale={locale} />
      </div>
    </div>
  )
}