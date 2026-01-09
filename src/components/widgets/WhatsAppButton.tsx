'use client'
import React from 'react'
import { Button, cn } from '@nextui-org/react'
import { WhatsAppIcon } from '@/components/shared/icons/whatsappIcon'

export const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/77078635362?text=Здравствуйте! Пишу с сайта moodmart.kz"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button
        color="secondary"
        variant="solid"
        className={cn(
          'px-2 min-w-0 rounded-full aspect-square transition-opacity bg-green',
        )}
        size="lg"
      >
        <WhatsAppIcon color="white" size={18} />
      </Button>
    </a>
  )
}
