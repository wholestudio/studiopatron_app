import type { CartSnapshot } from '@/shared/types/commerce';

export type CartRepository = {
  get(): Promise<CartSnapshot>;
  save(snapshot: CartSnapshot): Promise<void>;
};

const emptyCart: CartSnapshot = { items: [] };

export const localCartRepository: CartRepository = {
  async get() {
    return emptyCart;
  },
  async save() {},
};
