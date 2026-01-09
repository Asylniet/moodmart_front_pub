import React from 'react';
import useOrderStore from '@/store/order';

type CityType = "Алматы" | "Астана" | "Актобе" | "Караганды" | "Кызылорда";

const cities: CityType[] = ["Алматы", "Астана", "Актобе", "Караганды", "Кызылорда"];

const City: React.FC = () => {
    const { city, setCity } = useOrderStore();
    
    return (
        <div className='mb-4'>
            <label className='block font-medium' htmlFor='city'>город</label>
            <select
                id='city'
                value={city}
                onChange={(e) => setCity(e.target.value as CityType)}
                className='w-full border border-gray-300 py-2 px-4 text-m focus:outline-none'
            >
                {cities.map((cityOption) => (
                    <option key={cityOption} value={cityOption}>
                        {cityOption}
                    </option>
                ))}
            </select>
        </div>
    )
};

export default City;
