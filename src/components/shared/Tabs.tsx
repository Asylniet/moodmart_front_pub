import React from 'react'
import Button from '@/components/shared/Button'

export type Tab = {
  label: string
  value: string
}

type TabsProps = {
  tabs: Tab[] | readonly Tab[]
  activeTab: string
  onTabClick: (value: string) => void
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabClick }) => {
  return (
    <div className="flex border-b mt-12 mb-4">
      {tabs.map((tab) => (
        <Button
          variant="unstyled"
          key={tab.value}
          className={`px-4 py-2 ${activeTab === tab.value ? 'border-b-2 border-black font-bold' : 'text-gray-500'}`}
          onClick={() => onTabClick(tab.value)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  )
}

export default Tabs
