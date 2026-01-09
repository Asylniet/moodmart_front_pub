import React from 'react';
import useOrderStore from '@/store/order';

const House: React.FC = () => {
    const {house, setHouse} = useOrderStore();
    return (
        <div className='flex-1'>
            <label className='block' htmlFor='house'>дом</label>
            <input
            type='text'
            id='house'
            className='w-full border border-gray-300 py-2 px-4 text-m focus:outline-none'
            value={house}
            onChange={(e) => setHouse(e.target.value)}
            />
        </div>
    )
};

export default House;