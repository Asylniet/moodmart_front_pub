import Button from '@/components/shared/Button'

const SkinDiagnosticsPageServer = () => {
  return (
    <div className="mx-auto max-w-screen-4xl pt-2 pb-2 px-4 md:pt-4 md:pb-4 md:px-4 lg:px-20 mt-24">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Диагностика кожи в MoodMart Cosmetics
      </h2>
      <p className="mb-4">
        Диагностика кожи проводится экспертами MoodMart на профессиональном
        испанском аппарате Skeyndor.
      </p>
      <p className="mb-8">
        Она помогает точно определить состояние кожи и подобрать уход, который
        действительно работает.
      </p>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold mb-4">
          Как проходит диагностика
        </h3>
        <div className="space-y-4">
          <div>
            <p className="font-medium">1️⃣ Анализ кожи</p>
            <p>
              Проводится на аппарате Skin Smart Diagnosis — он оценивает 6
              ключевых параметров: уровень увлажнённости, состояние пор и
              морщин, наличие пигментации, загрязнений, закрытых комедонов и
              акне (3D-анализ).
            </p>
          </div>
          <div>
            <p className="font-medium">2️⃣ Уточнение данных</p>
            <p>
              Эксперт изучает результаты и задаёт уточняющие вопросы, чтобы
              подобрать максимально точный и эффективный уход.
            </p>
          </div>
          <div>
            <p className="font-medium">3️⃣ Индивидуальный подбор ухода</p>
            <p>
              После анализа данных формируется система ухода, подходящая именно
              вашему типу кожи — чтобы вы не тратили время и деньги впустую, а
              начали работать с причинами, а не с последствиями.
            </p>
          </div>
          <div>
            <p className="font-medium">4️⃣ Памятка по применению</p>
            <p>
              Вы получаете инструкцию и рекомендации по применению, чтобы видеть
              реальный результат.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold mb-4">
          Для кого подходит диагностика
        </h3>
        <p className="mb-4">
          Диагностика на аппарате подходит для тех, кто находится в городе
          Алматы и может прийти на офлайн-встречу с экспертом в одном из наших
          филиалов:
        </p>
        <ul className="list-none space-y-1">
          <li>📍 ул. Таугуль, 19</li>
          <li>📍 ул. Жумалиева, 86</li>
        </ul>
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold mb-4">
          Что делать, если вы находитесь в другом городе
        </h3>
        <p>
          Если у вас нет возможности прийти лично — мы проводим
          онлайн-консультацию. Это полноценная альтернатива диагностике, где
          эксперт разбирает состояние вашей кожи и подбирает уход дистанционно.
        </p>
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold mb-4">
          Что входит в онлайн-консультацию
        </h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>Анализ состояния кожи по фото и описанию</li>
          <li>Персональные рекомендации</li>
          <li>Разбор вашего текущего ухода (если он есть)</li>
          <li>Подбор системы ухода: база, активы, SPF, отшелушивание</li>
          <li>Объяснение, как и зачем использовать каждое средство</li>
          <li>Поддержка и ответы на все ваши вопросы</li>
        </ul>
        <p className="mt-4">
          Онлайн-формат удобен, если вы находитесь в другом городе или хотите
          получить рекомендации, не выходя из дома.
        </p>
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold mb-4">
          Результаты наших клиентов
        </h3>
        <p className="mb-4">
          В портфолио наших экспертов вы можете увидеть реальные результаты
          “до/после” — истории клиентов, которые уже прошли диагностику или
          консультацию. Более 10 000 человек смогли добиться здоровой, чистой
          кожи с помощью индивидуального подбора ухода после диагностики и
          консультации.
        </p>
        <iframe
          src="/portfolio.pdf#view=FitH"
          title="Портфолио результатов — PDF"
          className="w-full h-[70vh] rounded-md border border-gray-200"
        />
        <div className="mt-3">
          <a
            href="/portfolio.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline"
          >
            Открыть PDF в новой вкладке / Скачать
          </a>
        </div>
      </section>

      <section className="mb-6">
        <h3 className="text-2xl font-semibold mb-4">Как записаться</h3>
        <p className="mb-6">
          Запись на диагностику или консультацию проводится по времени, чтобы
          эксперт мог уделить вам максимум внимания. Выберите удобный формат 👇
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 border border-gray-200 rounded-lg p-4">
            <h4 className="text-xl font-semibold mb-2">Онлайн-консультация</h4>
            <p className="mb-4">Записаться на онлайн-консультацию</p>
            <a
              href="https://wa.me/77078635362?text=Хочу консультацию от эксперта&utm_source=website&utm_medium=button&utm_campaign=online_consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button>Написать в WhatsApp</Button>
            </a>
          </div>

          <div className="flex-1 border border-gray-200 rounded-lg p-4">
            <h4 className="text-xl font-semibold mb-2">
              Диагностика кожи (оффлайн в Алматы)
            </h4>
            <p className="mb-4">Записаться на диагностику кожи</p>
            <a
              href="https://wa.me/77078635362?text=Хочу записаться на диагностику кожи&utm_source=website&utm_medium=button&utm_campaign=offline_diagnostics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button>Написать в WhatsApp</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SkinDiagnosticsPageServer

export const dynamic = 'force-static'
