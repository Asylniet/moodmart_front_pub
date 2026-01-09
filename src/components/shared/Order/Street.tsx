import React from 'react';
import useOrderStore from '@/store/order';

const Street: React.FC = () => {
    const {address, setAddress} = useOrderStore();
    return (
        <div className='mb-4'>
            <label className='block' htmlFor='street'>улица</label>
            <input
                type='text'
                id='street'
                placeholder='Например: ул. Сатбаева 128, кв 17'
                className='w-full border border-gray-300 py-2 px-4 text-m focus:outline-none'
                value={address}
                onChange={(e) => setAddress(e.target.value)}
            />
        </div>
    )
};

export default Street;