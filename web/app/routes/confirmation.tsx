import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { api } from '@/api';
import { NoOrder, OrderPlaced } from '@/components/OrderPlaced/OrderPlaced';
import { pageMeta } from '@/lib/seo';
import type { Order } from '@/types';
import type { Route } from './+types/confirmation';

export function meta(_args: Route.MetaArgs) {
  return pageMeta({ title: 'Order placed', description: 'Thank you for your ZAYLORA order.', path: '/confirmation', noindex: true });
}

/** Loads the order named in ?o= (or, like the old page, the most recent order) through the API. */
export default function ConfirmationRoute() {
  const [params] = useSearchParams();
  const num = params.get('o') ?? '';
  const [state, setState] = useState<{ num: string; order: Order | null } | null>(null);

  useEffect(() => {
    let live = true;
    const load = async (): Promise<Order | null> => (num ? await api.orders.get(num) : null) ?? (await api.orders.list())[0] ?? null;
    load().then(
      (order) => live && setState({ num, order }),
      () => live && setState({ num, order: null }),
    );
    return () => {
      live = false;
    };
  }, [num]);

  const ready = state !== null && state.num === num;
  return (
    <main id="main" className="wrap">
      {!ready ? null : state.order ? <OrderPlaced order={state.order} /> : <NoOrder />}
    </main>
  );
}
