import router from 'next/router'
import { LogoSvg } from './LogoSvg'
import { WhatsAppIcon } from './icons/whatsappIcon'
import { FC } from 'react'
import Link from 'next/link'

interface SupportBlockProps {
  className?: string
  color?: string
  headingClassName?: string
}

const SupportBlock: FC<SupportBlockProps> = ({
  className,
  color = 'white',
  headingClassName = 'text-base md:text-lg lg:text-16px',
}) => {
  return (
    <div className={`${className}`}>
      <p className={`${headingClassName} text-${color} font-bold`}>
        нужна консультация?
      </p>
      <p
        className={`text-sm md:text-base lg:text-18px text-grey whitespace-normal mb-4 md:mb-5`}
      >
        наши специалисты ответят на любой вопрос
      </p>
      <div className="flex items-center">
        <WhatsAppIcon size={16} color={color} className="mr-2" />
        <Link href={'https://api.whatsapp.com/send/?phone=77078635362&text&type=phone_number&app_absent=0'} className={`text-grey a-${color}`}>
          WhatsApp
        </Link>
      </div>
    </div>
  )
}

export default SupportBlock
