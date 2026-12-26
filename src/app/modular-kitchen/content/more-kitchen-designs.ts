import { kitchenDesignsContent, type KitchenDesignCardItem } from './kitchen-designs';

export type MoreKitchenDesignsContent = {
  items: readonly KitchenDesignCardItem[];
};

export const moreKitchenDesignsContent: MoreKitchenDesignsContent = {
  items: kitchenDesignsContent.items.slice(6),
};
