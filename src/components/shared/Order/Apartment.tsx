import React from 'react';
import useOrderStore from '@/store/order';

const Apartment: React.FC = () => {
    const {apartment, setApartment} = useOrderStore();
    return (
        <div className='flex-1'>
            <label className='block' htmlFor='apartment'>квартира</label>
            <input
            type='text'
            id='apartment'
            className='w-full border border-gray-300 py-2 px-4 text-m focus:outline-none'
            value={apartment}
            onChange={(e) => setApartment(e.target.value)}
            />
        </div>
    )
};

export default Apartment;