import { Menu, X, Search } from 'lucide-react'
import { useState } from 'react'

const nav = [
  { name: 'Главная', id: 'home' },
  { name: 'О школе', id: 'about' },
  { name: 'Курсы', id: 'courses' },
  { name: 'Преподаватели', id: 'teachers' },
  { name: 'Контакты', id: 'contacts' }
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setOpen(false)
    }
  }

  return (
    <header className="bg-gray-300 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <span
        onClick={() => scrollTo('home')}
        className="text-xl font-bold text-blue-600 cursor-pointer"
      >
        UpSkill
      </span>

      
      <nav className="hidden md:flex gap-6 text-sm font-medium">
        {nav.map(item => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="hover:text-blue-500 transition"
          >
            {item.name}
          </button>
        ))}
      </nav>

      
      <button onClick={() => setOpen(!open)} className="md:hidden">
        {open ? <X /> : <Menu />}
      </button>

      
      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 p-6 md:hidden">
          {nav.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-left text-sm hover:text-blue-500 transition"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

