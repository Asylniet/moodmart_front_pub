import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type GiftState = { 
    image: string
    payment: number
    selfType: boolean
    selectedIndex: number
    setSelectedIndex: (index: number) => void
    number: string
    friendNumber: string
    recipientName: string
    message: string
    senderName: string
    timeType: boolean
    date: Date
    time: string
    setImage: (image: string) => void
    setPayment: (payment: number) => void
    setSelfType: (selfType: boolean) => void
    setNumber: (number: string) => void
    setFriendNumber: (friendNumber: string) => void
    setRecipientName: (recipientName: string) => void
    setMessage: (message: string) => void
    setSenderName: (senderName: string) => void
    setTimeType: (timeType: boolean) => void
    setDate: (date: Date) => void
    setTime: (time: string) => void
}

const useGiftStore = create<GiftState>()(
  persist(
    (set) => ({
      image: '',
      payment: 0,
      selfType: true,
      selectedIndex: 0,  // Изначальное значение индекса
      setSelectedIndex: (index) => set({ selectedIndex: index }),
      number: '',
      friendNumber: '',
      recipientName: '',
      message: '',
      senderName: '',
      timeType: true,
      date: new Date(),
      time: '17:00',
      setImage: (image) => set({ image }),
      setPayment: (payment) => set({ payment }),
      setSelfType: (selfType) => set({ selfType }),
      setNumber: (number) => set({ number }),
      setFriendNumber: (friendNumber) => set({ friendNumber }),
      setRecipientName: (recipientName) => set({ recipientName }),
      setMessage: (message) => set({ message }),
      setSenderName: (senderName) => set({ senderName }),
      setTimeType: (timeType) => set({ timeType }),
      setDate: (date) => set({ date }),
      setTime: (time) => set({ time }),
    }),
    {
      name: 'gift-storage', // storage name
      storage: createJSONStorage(() => sessionStorage), // using sessionStorage
    }
  )
)

export default useGiftStore
