import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type OrderState = {
  city: 'Алматы' | 'Астана' | 'Актобе' | 'Караганды' | 'Кызылорда';
  deliveryMethod: 'Самовывоз' | 'Курьером';
  paymentMethod: string;
  pickupPoint: string;
  address: string;
  house: string;
  apartment: string;
  comment: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  useBonuses: boolean;
  useGiftCards: boolean;
  fullAddress: string; // New computed field
  setCity: (city: OrderState['city']) => void;
  setDeliveryMethod: (deliveryMethod: OrderState['deliveryMethod']) => void;
  setPaymentMethod: (paymentMethod: string) => void;
  setPickupPoint: (pickupPoint: string) => void;
  setAddress: (address: string) => void;
  setHouse: (house: string) => void;
  setApartment: (apartment: string) => void;
  setComment: (comment: string) => void;
  setFirstName: (firstName: string) => void;
  setLastName: (lastName: string) => void;
  setPhoneNumber: (phoneNumber: string) => void;
  setEmail: (email: string) => void;
  setUseBonuses: (useBonuses: boolean) => void;
  setUseGiftCards: (useGiftCards: boolean) => void;
};

const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      city: 'Алматы',
      deliveryMethod: 'Самовывоз',
      paymentMethod: 'Оплата картой онлайн',
      pickupPoint: 'Алматы, пр. Жибек Жолы 135, офис 48',
      address: '',
      house: '',
      apartment: '',
      comment: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
      email: '',
      useBonuses: false,
      useGiftCards: false,
      fullAddress: '', // Initialize the new field
      setCity: (city) => set({ city }),
      setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      setPickupPoint: (pickupPoint) => set({ pickupPoint }),
      setAddress: (address) => set((state) => {
        const newAddress = address;
        const fullAddress = `${newAddress}, ${state.house}, кв ${state.apartment}`;
        return { address: newAddress, fullAddress };
      }),
      setHouse: (house) => set((state) => {
        const newHouse = house;
        const fullAddress = `${state.address}, ${newHouse}, кв ${state.apartment}`;
        return { house: newHouse, fullAddress };
      }),
      setApartment: (apartment) => set((state) => {
        const newApartment = apartment;
        const fullAddress = `${state.address}, ${state.house}, кв ${newApartment}`;
        return { apartment: newApartment, fullAddress };
      }),
      setComment: (comment) => set({ comment }),
      setFirstName: (firstName) => set({ firstName }),
      setLastName: (lastName) => set({ lastName }),
      setPhoneNumber: (phoneNumber) => set({ phoneNumber }),
      setEmail: (email) => set({ email }),
      setUseBonuses: (useBonuses) => set({ useBonuses }),
      setUseGiftCards: (useGiftCards) => set({ useGiftCards }),
    }),
    {
      name: 'order-storage',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

export default useOrderStore;
