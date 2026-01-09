import React from 'react';
import Link from 'next/link';
import Button from '@/components/shared/Button';

export const PaymentSuccess = () => (
  <div className="w-screen px-4 sm:px-20 py-5 mb-20 mt-28">
    <div className="flex flex-col items-center justify-center gap-4">
      <h2 className="text-3xl font-bold leading-tight mb-3 text-left sm:text-center">
        Оплата прошла успешно!
      </h2>
      <p className="text-md text-left sm:text-center">
        Спасибо за ваш заказ. Мы отправили подтверждение на вашу электронную почту.
      </p>
      <Link href="/profile">
        <Button className="mt-4">Перейти в профиль</Button>
      </Link>
    </div>
  </div>
);

export const PaymentFailure = ({ onRetry }: { onRetry: () => void }) => (
  <div className="w-screen px-4 sm:px-20 py-5 mb-20 mt-28">
    <div className="flex flex-col items-center justify-center gap-4">
      <h2 className="text-3xl font-bold leading-tight mb-3 text-left sm:text-center">
        Во время оплаты произошла ошибка
      </h2>
      <p className="text-md text-left sm:text-center">
        К сожалению, что-то пошло не так. Пожалуйста, попробуйте еще раз.
      </p>
      <Button className="mt-4" onClick={onRetry}>
        Попробовать снова
      </Button>
    </div>
  </div>
);
