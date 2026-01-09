import React, { useState } from 'react';
import useOrderStore from '@/store/order';

const pickupPoints: string[] = [
    "Алматы, ул. Таугуль 19",
    "Алматы, ул. Жумалиева 86",
];

const Pickup: React.FC = () => {
    const {pickupPoint, setPickupPoint} = useOrderStore();

    return (
        <div className='mb-4'>
            <label className='block'>пункт самовывоза</label>
            {pickupPoints.map((point) => (
                <div className='flex items-center mb-2' key={point}>
                    <input
                        type='radio'
                        id={point}
                        name='pickupPoint'
                        value={point}
                        checked={pickupPoint === point}
                        onChange={() => setPickupPoint(point)}
                        className='hidden'
                    />
                    <label htmlFor={point} className='flex items-center cursor-pointer'>
                        <span className={`w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 ${pickupPoint === point ? 'bg-black' : 'bg-white'}`}></span>
                        <span className='flex flex-col'>
                            <span>{point}</span>
                            <span className='text-sm'>с 10:00-21:00</span>
                        </span>
                    </label>
                </div>
            ))}
        </div>
    )
};

export default Pickup;
