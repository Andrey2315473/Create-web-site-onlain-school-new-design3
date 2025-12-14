export default function HowItWorks() {
  return (
    <section className="px-6 py-16 space-y-8">
      <h2 className="text-3xl font-bold">Как проходит обучение</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl space-y-2">
          <h3 className="text-xl font-semibold">Живые занятия</h3>
          <p>
            Онлайн-уроки в реальном времени.
            Можно задавать вопросы и сразу разбирать сложные темы.
          </p>
        </div>

        <div className="bg-blue-500 text-white p-6 rounded-xl space-y-2">
          <h3 className="text-xl font-semibold">Домашние задания</h3>
          <p>
            Практика на заданиях формата ОГЭ и ЕГЭ
            с обязательной проверкой и разбором ошибок.
          </p>
        </div>

        <div className="bg-blue-500 text-white p-6 rounded-xl space-y-2">
          <h3 className="text-xl font-semibold">Контроль результата</h3>
          <p>
            Пробные экзамены, отчёты для родителей
            и постоянный контроль прогресса ученика.
          </p>
        </div>
      </div>
    </section>
  )
}

