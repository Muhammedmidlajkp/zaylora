import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { createRoutesStub, MemoryRouter } from 'react-router';
import { beforeAll, describe, expect, it } from 'vitest';
import CollectionRoute, { loader as collectionLoader } from '../../app/routes/collection';
import { BagDrawer } from '@/components/BagDrawer/BagDrawer';
import { OtpInput } from '@/components/OtpInput/OtpInput';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { PRODUCTS } from '@/data/products';
import { AppProviders } from '@/features/AppProviders';
import { useRegion } from '@/features/region/region';
import { useUi } from '@/features/ui/ui';

// jsdom has no layout; the focus trap skips elements without boxes, so give every element one box.
beforeAll(() => {
  Element.prototype.getClientRects = function getClientRects() {
    return [{ width: 1, height: 1 }] as unknown as DOMRectList;
  };
});

const mehr = PRODUCTS.find((p) => p.id === 'mehr')!;

function RegionButton() {
  const { setRegion } = useRegion();
  return (
    <button type="button" onClick={() => setRegion('gulf')}>
      to gulf
    </button>
  );
}

describe('ProductCard', () => {
  it('links to the product page and shows the price in the region currency', async () => {
    render(
      <MemoryRouter>
        <AppProviders>
          <RegionButton />
          <ProductCard product={mehr} />
        </AppProviders>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/product/mehr');
    expect(within(link).getByRole('heading', { name: mehr.name })).toBeInTheDocument();
    expect(link).toHaveTextContent('₹');
    await userEvent.click(screen.getByRole('button', { name: 'to gulf' }));
    expect(link).toHaveTextContent('AED');
  });
});

describe('Collection filter sheet', () => {
  const renderCollection = (url: string) => {
    const Stub = createRoutesStub([
      {
        path: '/collection',
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Component: CollectionRoute as any,
        loader: collectionLoader,
      },
    ]);
    return render(
      <AppProviders>
        <Stub initialEntries={[url]} />
      </AppProviders>,
    );
  };

  it('updates the "Show N pieces" count live as chips are toggled', async () => {
    const user = userEvent.setup();
    const { container } = renderCollection('/collection');
    await screen.findByRole('heading', { name: 'All pieces' });
    const all = PRODUCTS.length;
    expect(container.querySelector('#show-label')).toHaveTextContent(`Show ${all} pieces`);
    await user.click(container.querySelector<HTMLElement>('#filter [data-k="sleeve"] [data-v="full"]')!);
    const full = PRODUCTS.filter((p) => p.sleeve === 'Full sleeve').length;
    expect(container.querySelector('#show-label')).toHaveTextContent(`Show ${full} ${full === 1 ? 'piece' : 'pieces'}`);
    expect(container.querySelector('#count')).toHaveTextContent(`${full} ${full === 1 ? 'piece' : 'pieces'}`);
    expect(screen.getByRole('button', { name: 'Remove Full sleeve' })).toBeInTheDocument();
  });

  it('offers a one-tap undo when nothing matches', async () => {
    const user = userEvent.setup();
    const { container } = renderCollection('/collection?length=knee&lining=lined');
    await screen.findByRole('heading', { name: 'All pieces' });
    expect(container.querySelector('#count')).toHaveTextContent('0 pieces');
    await user.click(screen.getByRole('button', { name: 'Remove the last filter' }));
    expect(container.querySelector('#undo')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Remove Lined' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Remove Knee length' })).toBeInTheDocument();
  });
});

describe('BagDrawer', () => {
  function Opener() {
    const { openSheet } = useUi();
    return (
      <button type="button" onClick={() => openSheet('bag')}>
        open bag
      </button>
    );
  }

  it('traps focus, closes with Esc and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppProviders>
          <Opener />
          <BagDrawer />
        </AppProviders>
      </MemoryRouter>,
    );
    const trigger = screen.getByRole('button', { name: 'open bag' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Your bag' });
    await act(() => new Promise((r) => setTimeout(r, 80)));
    expect(dialog).toContainElement(document.activeElement as HTMLElement);

    const focusables = [...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea')];
    focusables.at(-1)!.focus();
    await user.tab();
    expect(document.activeElement).toBe(focusables[0]);
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(focusables.at(-1));

    await user.keyboard('{Escape}');
    expect(document.activeElement).toBe(trigger);
  });
});

describe('OtpInput', () => {
  function Harness() {
    const [v, setV] = useState('');
    return <OtpInput id="otp" value={v} onChange={setV} focusOnMount={false} />;
  }
  it('keeps digits only, at most 6', async () => {
    render(<Harness />);
    const input = screen.getByLabelText('OTP');
    await userEvent.type(input, '12a3-45 678');
    expect(input).toHaveValue('123456');
    expect(input).toHaveAttribute('autocomplete', 'one-time-code');
    expect(input).toHaveAttribute('inputmode', 'numeric');
  });
});
