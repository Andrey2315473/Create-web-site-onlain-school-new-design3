
export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gray-100 px-6 py-16"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Подготовка к ОГЭ и ЕГЭ{' '}
            <span className="text-blue-500">
              с гарантией результата
            </span>
          </h1>

          <p className="text-lg text-gray-700 max-w-xl">
            Онлайн-школа <b>UpSkill</b> помогает ученикам 9–11 классов
            повысить баллы, закрыть пробелы в знаниях и уверенно
            поступить в выбранный вуз.
          </p>

          <ul className="space-y-2 text-gray-700">
            <li>✅ Средний результат учеников — <b>+27 баллов</b></li>
            <li>✅ Более <b>5 лет</b> готовим к экзаменам</li>
            <li>✅ Преподаватели — эксперты ОГЭ и ЕГЭ</li>
          </ul>

          <button className="mt-4 bg-blue-500 hover:bg-blue-600 transition text-white px-6 py-3 rounded-lg text-base">
            Записаться на бесплатное занятие
          </button>
        </div>

        
        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <img
  src="/hero.svg"
  alt="Онлайн-обучение UpSkill"
  className="w-full h-auto rounded-xl"
/>
          </div>
        </div>
      </div>
    </section>
  )
}

