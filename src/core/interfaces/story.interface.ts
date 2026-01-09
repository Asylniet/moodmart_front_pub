import * as React from 'react'

export interface StoriesProps {
  stories: Story[]
  width?: NumberOrString
  loader?: JSX.Element
  header?: Function
  storyContainerStyles?: Record<string, any>
  storyInnerContainerStyles?: Record<string, any>
  storyStyles?: Object
  progressContainerStyles?: Object
  progressWrapperStyles?: Object
  progressStyles?: Object
  loop?: boolean
  defaultInterval?: number
  isPaused?: boolean
  isActive?: boolean
  currentIndex?: number
  renderers?: {
    renderer: Renderer
    tester: Tester
  }[]
  onAllStoriesEnd?: Function
  onStoryStart?: Function
  onStoryEnd?: Function
  onNext?: Function
  onPrevious?: Function
  onPreviousEnd?: Function
  keyboardNavigation?: boolean
  preventDefault?: boolean
  preloadCount?: number
  storyClassname?: string
  activeStoryClassname?: string
  onClose?: Function
}

export interface StoriesGlobalCtx {
  width?: NumberOrString
  loader?: JSX.Element
  header?: Function
  storyContainerStyles?: Record<string, any>
  storyInnerContainerStyles?: Record<string, any>
  storyStyles?: Object
  progressContainerStyles?: Object
  progressWrapperStyles?: Object
  progressStyles?: Object
  loop?: boolean
  defaultInterval?: number
  isPaused?: boolean
  isActive?: boolean
  currentIndex?: number
  renderers?: {
    renderer: Renderer
    tester: Tester
  }[]
  onAllStoriesEnd?: Function
  onStoryStart?: Function
  onStoryEnd?: Function
  onPrevious?: Function
  onPreviousEnd?: Function
  onNext?: Function
  keyboardNavigation?: boolean
  preventDefault?: boolean
  preloadCount?: number
  storyClassname?: string
  activeStoryClassname?: string
  onClose?: Function
}

type NumberOrString = number | string

export interface StoriesContext {
  stories: Story[]
}

export interface ContainerState {
  currentId: number
  pause: boolean
  count: number
  storiesDone: number
}

export type Action = (action: 'play' | 'pause', bufferAction?: boolean) => void
export type Renderer = React.FC<{
  action: Action
  isPaused: boolean
  isActive?: boolean
  story: Story
  config: {
    width?: NumberOrString
    height?: NumberOrString
    loader?: JSX.Element
    header?: Function
    storyStyles?: Object
  }
  messageHandler: (type: string, data: any) => { ack: 'OK' | 'ERROR' }
}>

export type Tester = (story: Story) => {
  condition: boolean
  priority: number
}

export interface StoryProps {
  story: Story
  action: Action
  playState: boolean
  getVideoDuration: Function
  bufferAction: boolean
}

export interface StoryState {
  loaded: boolean
  showMore: boolean
}

export interface Story {
  name?: string
  text?: string
  file?: string
  seeMore?: React.FC<{ close: () => void }>
  seeMoreCollapsed?: React.ComponentType<{
    toggleMore: (show: boolean) => void
    action: Action
  }>
  header?: Header
  type?: string
  duration?: number
  styles?: object
  content?: Renderer
  originalContent?: Renderer
  preloadResource?: boolean
  muted?: boolean
}

export interface Header {
  heading: string
  subheading: string
  profileImage: string
}

export interface SeeMoreProps {
  seeMoreContent: React.FC<{ close: () => void }>
  showContent: boolean
  action: Action
  toggleMore: (show: boolean) => void
  customCollapsed?: React.ComponentType<{
    toggleMore: (show: boolean) => void
    action: Action
  }>
}

export interface HeaderProps {
  profileImage: string
  heading: string
  subheading: string
}

export interface ProgressProps {
  width: number
  active: number
  count: number
}

export interface ProgressWrapperProps {
  children: any
  width: number
  pause: boolean
  bufferAction: boolean
}

export interface ProgressArrayProps {}

export interface ProgressContext {
  currentId: number
  videoDuration: number
  bufferAction: boolean
  pause: boolean
  next: Function
}

export interface StoryCircle {
  name: string
  fresh_contents: Story[]
  cover: string
}
