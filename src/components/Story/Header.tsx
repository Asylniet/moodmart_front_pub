import React, { useContext } from 'react'
import {
  HeaderProps,
  StoriesGlobalCtx,
} from '@/core/interfaces/story.interface'
import { XIcon } from 'lucide-react'
import Button from '@/components/shared/Button'
import StoriesGlobalContext from '@/context/Story'

const Header = ({ profileImage, heading, subheading }: HeaderProps) => {
  const globalContext = useContext<StoriesGlobalCtx>(StoriesGlobalContext)

  const { onClose } = globalContext

  const closeStories = () => {
    onClose?.()
  }

  return (
    <div className="flex items-center">
      {profileImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="border-2 border-white mr-3 rounded-full w-10 h-10 min-w-10"
          alt={heading}
          style={styles.img}
          src={profileImage}
        />
      )}
      <span className="flex flex-col w-full" style={styles.text}>
        <p className="m-0 mb-1 text-base text-white line-clamp-1">{heading}</p>
        <p className="m-0 text-sm text-white line-clamp-1">{subheading}</p>
      </span>
      <Button
        onClick={closeStories}
        variant="ghost"
        size="icon"
        className="ml-auto cursor-pointer z-10 text-white hover:text-black"
      >
        <XIcon className="w-5 h-5" />
      </Button>
    </div>
  )
}

const styles = {
  img: {
    filter: 'drop-shadow(0 0px 2px rgba(0, 0, 0, 0.5))',
  },
  text: {
    filter: 'drop-shadow(0 0px 3px rgba(0, 0, 0, 0.9))',
  },
}

export default Header
