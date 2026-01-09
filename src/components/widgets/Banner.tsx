import React from 'react'
import Image from 'next/image'

interface BannerProps {
  title: string
  image: string
  overlay?: boolean
}

const Banner: React.FC<BannerProps> = ({ title, image, overlay }) => {
  return (
    <div className="relative h-[363px]">
      {overlay && <div className="absolute inset-0 bg-black/40" />}
      <Image
        src={image}
        width={0}
        height={0}
        sizes="100vw"
        alt={title}
        className="w-full h-full object-cover"
      />
      <h3 className="text-white font-sans text-[36px] font-medium absolute left-0 bottom-0 pb-12 pl-[80.5px] max-lg:pl-10 max-lg:text-[24px] max-w-full whitespace-nowrap overflow-hidden text-ellipsis">
        {title}
      </h3>
    </div>
  )
}

export default Banner
