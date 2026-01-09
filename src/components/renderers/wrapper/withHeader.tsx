import React from 'react'
import Header from '@/components/Story/Header'
import { Story } from '@/core/interfaces/story.interface'

const withHeader: React.FC<
  React.PropsWithChildren<{
    story: Story
    globalHeader?: Function
  }>
> = ({ story, globalHeader, children }) => {
  return (
    <>
      {children}
      {story.name && (
        <div
          style={{
            position: 'absolute',
            left: 12,
            top: 20,
            zIndex: 19,
            width: 'calc(100% - 24px)',
          }}
        >
          {typeof story === 'object' ? (
            globalHeader ? (
              globalHeader(story.header)
            ) : (
              <Header
                heading={story.name}
                subheading={story.text ? story.text : ''}
                profileImage={
                  story.type === 'image' && story.file
                    ? story.file
                    : '/images/photo1.svg'
                }
              />
            )
          ) : null}
        </div>
      )}
    </>
  )
}

export default withHeader
