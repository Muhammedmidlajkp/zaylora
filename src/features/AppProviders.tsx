import type { ReactNode } from 'react';
import { BagProvider } from './bag/bag';
import { OrdersProvider } from './orders/orders';
import { RegionProvider } from './region/region';
import { SessionProvider } from './session/session';
import { UiProvider } from './ui/ui';
import { WishlistProvider } from './wishlist/wishlist';

/** Every piece of shared state, in one place. Used by the app shell and by tests. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <UiProvider>
      <RegionProvider>
        <BagProvider>
          <WishlistProvider>
            <SessionProvider>
              <OrdersProvider>{children}</OrdersProvider>
            </SessionProvider>
          </WishlistProvider>
        </BagProvider>
      </RegionProvider>
    </UiProvider>
  );
}
