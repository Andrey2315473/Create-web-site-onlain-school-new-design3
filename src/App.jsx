import Header from './components/Header'
import Hero from './components/Hero'
import Formats from './components/Formats'
import HowItWorks from './components/HowItWorks'
import Courses from './components/Courses'
import Reviews from './components/Reviews'
import Teachers from './components/Teachers'
import Contacts from './components/Contacts'

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <Header />
      <Hero />
      <Formats />
      <HowItWorks />
      <Courses />
      <Reviews />
      <Teachers />
      <Contacts />
    </div>
  )
}
