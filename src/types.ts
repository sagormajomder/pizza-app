export type Pizza = {
  name: string;
  price: number;
};

export type OrderPizza = {
  id: number;
  pizza: Pizza;
  status: 'ordered' | 'completed';
};
