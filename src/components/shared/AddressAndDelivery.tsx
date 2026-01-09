import React, { useState } from 'react'
import CardRevealer from '@/components/widgets/CardRevealer'
import useOrderStore from '@/store/order'
import City from './Order/City'
import DeliveryMethod from './Order/DeliveryMethod'
import Pickup from './Order/Pickup'
import Street from './Order/Street'
import House from './Order/House'
import Apartment from './Order/Apartment'
import Comments from './Order/Comments'

const AddressAndDelivery: React.FC = () => {
  const {
    city,
    deliveryMethod,
    pickupPoint,
    address,
    house,
    apartment,
    comment,
  } = useOrderStore()

  const [isAddressCardOpen, setIsAddressCardOpen] = useState(true)

  return (
    <CardRevealer
      title="Адрес и доставка"
      step="1/3"
      isOpen={isAddressCardOpen}
      onClose={() => setIsAddressCardOpen(false)}
      onOpen={() => setIsAddressCardOpen(true)}
      text={
        deliveryMethod === 'Курьером' ? (
          <>
            <p>курьерская доставка</p>
            <p>
              Казахстан, г. {city}
              {address ? `, ${address}` : null}
              {house ? `, ${house}` : null}
              {apartment ? `, кв. ${apartment}` : null}
            </p>
            {comment ? <p>Коммент: {comment}</p> : null}
          </>
        ) : (
          <p className="text-m">пункт самовывоза: {pickupPoint}</p>
        )
      }
    >
      <City />
      <DeliveryMethod />

      {deliveryMethod === 'Самовывоз' && <Pickup />}

      {deliveryMethod === 'Курьером' && (
        <>
          <Street />
          <div className="mb-4 flex gap-4">
            <House />
            <Apartment />
          </div>
          <Comments />
        </>
      )}
    </CardRevealer>
  )
}

export default AddressAndDelivery
