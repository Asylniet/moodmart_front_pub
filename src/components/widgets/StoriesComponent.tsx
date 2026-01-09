'use client'
import React, { Fragment, useEffect, useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import StoryGroup from './StoryGroup'
import { createPortal } from 'react-dom'
import { StoryResponse } from '@/services/stories'
import { Story } from '@/core/interfaces/story.interface'
import Button from '@/components/shared/Button'
import Link from 'next/link'

type StoryTestProps = {
  circles: StoryResponse[]
  className?: string
}

export const StoriesComponent: React.FC<StoryTestProps> = ({
  circles,
  className,
}) => {
  const [initialGroupIndex, setInitialGroupIndex] = useState<number>(0)
  const [isStoryOpen, setIsStoryOpen] = useState(false)
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0)
  const oneCircle = circles.length === 1
  const handleCircleClick = (index: number) => {
    setInitialGroupIndex(index)
    setIsStoryOpen(true)
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'Escape':
        setIsStoryOpen(false)
        break
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div
      className={`px-2 flex items-center sm:justify-center overflow-x-auto scrollbar-hidden gap-8 ${className ? className : ''}`}
    >
      {circles.map((circle, index) => (
        <div
          key={index + circle.name}
          className={`flex flex-col items-center ${!isStoryOpen ? 'cursor-pointer' : 'cursor-default'}`}
          onClick={() => !isStoryOpen && handleCircleClick(index)}
        >
          <div className="relative sm:w-24 sm:h-24 w-20 h-20 rounded-full overflow-hidden">
            <Image
              src={
                circle.cover.length > 0 && circle.cover
                  ? circle.cover
                  : '/images/photo1.svg'
              }
              fill
              alt={circle.name}
              className={`border-2 border-primary border-solid rounded-full object-cover ${isStoryOpen && currentGroupIndex !== index ? 'opacity-50' : ''}`}
            />
          </div>
          <p className="mt-4">{circle.name}</p>
        </div>
      ))}
      {isStoryOpen
        ? createPortal(
            <div className="z-50 fixed inset-0">
              <div className="relative flex justify-center items-center w-full h-full">
                <Swiper
                  spaceBetween={50}
                  slidesPerView={3}
                  centeredSlides={true}
                  preventInteractionOnTransition={true}
                  slidesPerGroup={1}
                  slidesPerGroupSkip={1}
                  slideToClickedSlide={true}
                  touchStartPreventDefault={false}
                  initialSlide={initialGroupIndex}
                  // allowTouchMove={false}
                  onSlideChange={(swiper) => {
                    setCurrentGroupIndex(swiper.activeIndex)
                  }}
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                    },
                    768: {
                      slidesPerView: oneCircle ? 1 : 2,
                    },
                    1024: {
                      slidesPerView: oneCircle ? 1 : 3,
                    },
                  }}
                >
                  {circles.map((circle, index) => (
                    <Fragment key={circle.name}>
                      <SwiperSlide className="min-w-64  sm:min-w-96">
                        <StoryGroup
                          stories={circle.fresh_contents.map((content) => ({
                            ...content,
                            seeMore: content.link
                              ? () => {
                                  return <div className="text-white">Hello</div>
                                }
                              : undefined,
                            seeMoreCollapsed: () => {
                              return (
                                <div className="w-full flex items-center justify-center py-2">
                                  <div className="absolute inset-0 flex items-center justify-center w-full h-full bg-gradient-to-t from-black to-transparent" />
                                  <Link href={content.link!}>
                                    <Button
                                      className="border-white text-white"
                                      variant="outline"
                                      size="small"
                                    >
                                      {content.button_text || 'Перейти'}
                                    </Button>
                                  </Link>
                                </div>
                              )
                            },
                          }))}
                          closeStories={() => setIsStoryOpen(false)}
                          isActive={index === currentGroupIndex}
                          initialGroupIndex={initialGroupIndex}
                          setCurrentGroupIndex={setCurrentGroupIndex}
                        />
                      </SwiperSlide>
                    </Fragment>
                  ))}
                </Swiper>
                <div
                  className={`absolute bg-black bg-opacity-75 w-full h-full`}
                  onClick={() => setIsStoryOpen(false)}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
