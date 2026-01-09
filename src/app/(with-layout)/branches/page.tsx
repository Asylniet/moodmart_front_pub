import Link from 'next/link'

const BranchesPageServer = () => {
  return (
    <div className="mx-auto max-w-screen-4xl pt-2 pb-2 px-4 md:pt-4 md:pb-4 md:px-4 lg:px-20 mt-24">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Магазины и контакты
      </h2>
      <p className="mb-4">
        Moodmart — это сеть магазинов уходовой косметики, где можно пройти{' '}
        <Link className="text-primary underline" href="/skin-diagnostics">
          диагностику кожи
        </Link>
        , получить консультацию эксперта и подобрать индивидуальный уход.
      </p>
      <p className="mb-4">
        Мы работаем онлайн по всему СНГ, поэтому вы можете заказать продукцию и
        получить консультацию эксперта из любого города
      </p>
      <p className="mb-4">
        А если вы находитесь в Алматы — приглашаем вас посетить наши
        офлайн-точки:
      </p>
      <p className="mb-2">📍 Таугуль 19</p>
      <p className="mb-4">📍 Жумалиева 86</p>
      <p className="mb-4">
        Каждая точка оборудована профессиональным аппаратом для диагностики кожи
        и уютной зоной консультаций
      </p>
      <p className="mb-4">
        Вы можете прийти лично или записаться заранее — чтобы эксперт уделил вам
        максимум внимания.
      </p>
      <iframe
        id="map_330476390"
        frameBorder="0"
        width="100%"
        height="600px"
        src="https://makemap.2gis.ru/widget?data=eJy1kN1uozAQRt_FvQyqDOY3Ui6IaZNsrRZXlSpS9YIFL3HlYGRMskmUd-9At2-w9Z39zYznnAvSphZG1Cuh98IaKXo0f7sge-oEmqN7UdrBCOSgzuhOGDvlF1RppQ3kN9iL3T8e5FZaNXa8vCaH7crdVS0fSqIXENWir4zsrNQtFOTrdIZ_rXknl-tqfz9s6XJZeWrHaCabzYEru8owO_P-kUaYfXBb0xNmaYOLnA8J9XHxm_f02DxlRb95ekjl-Q4y8txYesSsiBlJZ_DpedPW4i-au_j7XB3UfEGeRoR_hLmWrYX6SoMI2ZZ2EhCFt4lLfNfxya0XkCAM36Fd1jAvJNHV-XlBZz480hAXGT_YVYpZxoeazjDDDX5gIGeUlD83CUgqjv0muwtymhzzZrH4H_BxFEShN9G7buB_w8OFXN8dtC-7XPfya-ELUqVF87GWkMSPYujASeQGDlJjPrkMQi8MvCCO4gTW03oPyxGYCuBaqdedEGo7vVoziOsnSILKzA"
        sandbox="allow-modals allow-forms allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation"
      ></iframe>
    </div>
  )
}

export default BranchesPageServer

export const dynamic = 'force-static'
