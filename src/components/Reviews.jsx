import { useEffect, useRef } from 'react'

const reviews = [
  {
    name: 'Анна К.',
    role: 'мама ученика, 11 класс',
    text: 'Сын занимался математикой и информатикой. Пришёл с уровнем около 60 баллов, в итоге сдал ЕГЭ на 88 и 91. Очень понравилась система контроля и постоянная обратная связь от преподавателя.',
    result: 'ЕГЭ по математике — 88 баллов'
  },
  {
    name: 'Илья С.',
    role: 'ученик, 11 класс',
    text: 'Объясняют реально понятно, даже сложные темы. Домашки много, но именно это помогло набить руку. Писали пробники почти каждый месяц.',
    result: 'ЕГЭ по обществознанию — 94 балла'
  },
  {
    name: 'Екатерина М.',
    role: 'мама ученицы, 9 класс',
    text: 'Готовились к ОГЭ по русскому языку. Дочь стала увереннее писать сочинения, ушёл страх перед экзаменами. Очень благодарны преподавателю и куратору.',
    result: 'ОГЭ по русскому — 5'
  },
  {
    name: 'Даниил П.',
    role: 'ученик, 11 класс',
    text: 'До курсов вообще не понимал физику. Здесь всё разложили по полочкам, много практики. Без этой школы точно не вытянул бы экзамен.',
    result: 'ЕГЭ по физике — 82 балла'
  },
  {
    name: 'Ольга В.',
    role: 'мама ученика',
    text: 'Понравилось, что постоянно держат связь с родителями: отчёты, пробники, рекомендации. Видно, что школа нацелена на результат.',
    result: 'Поступление в технический вуз'
  },
  {
    name: 'Мария Л.',
    role: 'ученица, 10 класс',
    text: 'Занимаюсь уже второй год. Очень комфортная атмосфера, не страшно задавать вопросы. Планирую готовиться здесь и к ЕГЭ.',
    result: 'Уверенный рост баллов'
  }
]

export default function Reviews() {
  const refs = useRef([])

  useEffect(() => {
    refs.current.forEach((el, i) => {
      if (!el) return
      el.style.opacity = 0
      el.style.transform = 'translateY(30px)'
      setTimeout(() => {
        el.style.transition = 'all 0.6s ease'
        el.style.opacity = 1
        el.style.transform = 'translateY(0)'
      }, i * 150)
    })
  }, [])

  return (
    <section className="px-6 py-20 bg-gray-100">
      <h2 className="text-3xl font-bold mb-10">
        Отзывы учеников и родителей
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review, i) => (
          <div
            key={i}
            ref={el => (refs.current[i] = el)}
            className="bg-white p-6 rounded-xl shadow space-y-4"
          >
            <div>
              <p className="font-semibold">{review.name}</p>
              <p className="text-sm text-gray-500">{review.role}</p>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              {review.text}
            </p>

            <div className="text-blue-500 font-semibold text-sm">
              {review.result}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

