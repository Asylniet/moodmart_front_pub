import React from 'react'
import useOrderStore from '@/store/order'
import Button from '@/components/shared/Button'

const DeliveryMethod: React.FC = () => {
  const { deliveryMethod, setDeliveryMethod } = useOrderStore()

  return (
    <div className="mb-4">
      <label className="block">метод доставки</label>
      <div className="flex gap-4">
        <Button
          onClick={() => setDeliveryMethod('Самовывоз')}
          variant="outline"
          className={`flex-col flex-1 border-2 p-2 ${deliveryMethod === 'Самовывоз' ? 'text-primary border-primary' : 'text-black'}`}
        >
          <p className="font-bold">Самовывоз</p>
          <p className="text-s">Сегодня</p>
        </Button>
        <Button
          onClick={() => setDeliveryMethod('Курьером')}
          variant="outline"
          className={`flex-col justify-center flex-1 border-2 p-2 ${deliveryMethod === 'Курьером' ? 'text-primary border-primary' : 'text-black'}`}
        >
          <p className="font-bold">Курьером</p>
        </Button>
      </div>
    </div>
  )
}

export default DeliveryMethod
