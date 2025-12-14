export default function Formats() {
  return (
    <section id="about" className="px-6 py-16 ...">

      <h2 className="text-3xl font-bold">Форматы обучения</h2>

      <div className="grid md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow space-y-3">
          <h3 className="text-xl font-semibold">Общая группа</h3>
          <p className="text-gray-600">
            Оптимальный вариант для системной подготовки
            в комфортном темпе.
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>— До 15 учеников в группе</li>
            <li>— Живые онлайн-занятия</li>
            <li>— Регулярные пробники</li>
            <li>— Проверка домашних заданий</li>
          </ul>
          <p className="font-semibold text-blue-500">
            Подходит для большинства учеников
          </p>
        </div>

        
        <div className="bg-white p-6 rounded-xl shadow space-y-3 border-2 border-blue-500">
          <h3 className="text-xl font-semibold">Мини-группа</h3>
          <p className="text-gray-600">
            Максимум внимания от преподавателя
            и быстрый рост баллов.
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>— До 6 учеников</li>
            <li>— Глубокий разбор ошибок</li>
            <li>— Индивидуальная обратная связь</li>
            <li>— Контроль прогресса</li>
          </ul>
          <p className="font-semibold text-blue-500">
            Самый популярный формат
          </p>
        </div>

        
        <div className="bg-white p-6 rounded-xl shadow space-y-3">
          <h3 className="text-xl font-semibold">Индивидуально</h3>
          <p className="text-gray-600">
            Персональная подготовка под конкретные цели
            и уровень ученика.
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>— Персональный план</li>
            <li>— Гибкий график</li>
            <li>— Максимальная эффективность</li>
            <li>— Работа над слабыми местами</li>
          </ul>
          <p className="font-semibold text-blue-500">
            Для максимального результата
          </p>
        </div>
      </div>
    </section>
  )
}

