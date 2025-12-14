export default function Courses() {
  return (
    <section id="courses" className="px-6 py-20 ...">

      <h2 className="text-3xl md:text-4xl font-bold text-left mb-10">
  Наши курсы
</h2>


      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl space-y-3">
          <h3 className="text-xl font-semibold">Гуманитарный профиль</h3>
          <p>
            Русский язык, литература, история, обществознание.
          </p>
          <p className="text-sm">
            Подготовка с нуля или повышение баллов
            до 80–90+.
          </p>
        </div>

        <div className="bg-blue-600 text-white p-6 rounded-xl space-y-3">
          <h3 className="text-xl font-semibold">Физ-мат профиль</h3>
          <p>
            Математика, физика, информатика.
          </p>
          <p className="text-sm">
            Чёткая система, сложные задачи,
            подготовка к топ-вузам.
          </p>
        </div>

        <div className="bg-blue-500 text-white p-6 rounded-xl space-y-3">
          <h3 className="text-xl font-semibold">Индивидуальные траектории</h3>
          <p>
            Комбинация предметов под конкретный вуз.
          </p>
          <p className="text-sm">
            Максимальная эффективность и гибкий план.
          </p>
        </div>
      </div>
    </section>
  )
}

