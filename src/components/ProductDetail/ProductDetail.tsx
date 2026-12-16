import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { useBag } from '@/features/bag/bag';
import { useRegion } from '@/features/region/region';
import { useUi } from '@/features/ui/ui';
import { useWishlist } from '@/features/wishlist/wishlist';
import { CATEGORY_LABELS } from '@/lib/filters';
import { formatMoney } from '@/lib/format';
import {
  addButtonLabel,
  deliveryText,
  fitMessage,
  guideText,
  initialSize,
  isReady,
  needsLength,
} from '@/lib/product';
import { waLink } from '@/lib/whatsapp';
import type { Product } from '@/types';
import { Accordion } from '../Accordion/Accordion';
import { Button } from '../Button/Button';
import { Img } from '../Img/Img';
import { LengthRuler } from '../LengthRuler/LengthRuler';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { SectionHead } from '../Section/Section';
import { SizeChips } from '../SizeChips/SizeChips';
import { Swatches } from '../Swatches/Swatches';
import { TextAnchor, TextButton } from '../TextLink/TextLink';
import { Icon } from '../Icon/Icon';
import { TryOnSheet } from '../TryOn/TryOn';
import styles from './ProductDetail.module.css';

const GALLERY_SIZES = '(min-width:900px) 40vw, 88vw';
const DETAIL_WIDTHS = [480, 800, 1200] as const;

interface ProductDetailProps {
  product: Product;
  /** The two pieces shown under "Wear it with". */
  wear: Product[];
}

/** The product page: gallery, size and length pickers, add to bag, coverage facts, guides and "Wear it with". */
export function ProductDetail({ product: p, wear }: ProductDetailProps) {
  const { region } = useRegion();
  const { add } = useBag();
  const { openSheet, toast } = useUi();
  const wish = useWishlist();
  const needLen = needsLength(p);
  const [size, setSize] = useState<string | null>(() => initialSize(p));
  const [len, setLen] = useState<number | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [stickyHidden, setStickyHidden] = useState(true);
  const fitRef = useRef<HTMLDivElement>(null);

  const ready = isReady(size, len, needLen);
  const label = addButtonLabel(size, len, needLen);
  const saved = wish.has(p.id);
  const deliv = deliveryText(region);
  const price = formatMoney(p.price, region);

  // Phones: leave room under the page for the sticky bar.
  useEffect(() => {
    document.body.classList.add('has-sticky');
    return () => document.body.classList.remove('has-sticky');
  }, []);

  // The sticky bar shows only once the size and length block has scrolled out of view, so it never covers the chips.
  useEffect(() => {
    const fit = fitRef.current;
    if (!fit) return undefined;
    if (!('IntersectionObserver' in window)) {
      setStickyHidden(false);
      return undefined;
    }
    const io = new IntersectionObserver((es) => setStickyHidden(es[0]?.isIntersecting ?? false), {
      threshold: 0,
    });
    io.observe(fit);
    return () => io.disconnect();
  }, []);

  const doAdd = () => {
    if (!ready) {
      fitRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(needLen ? 'Choose a size and a length first.' : 'Choose a size first.');
      return;
    }
    if (size) {
      add(p, size, len);
      openSheet('bag');
    }
  };

  const openGuide = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setGuideOpen(true);
    document.getElementById('fit-guide')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <main id="main" className="wrap" data-bg>
        <div className={styles.pdp} id="pdp">
          {/* On phones the photos scroll sideways; tabIndex lets keyboard users scroll them too. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className={styles.gallery} id="gallery" role="region" aria-label="Product images" tabIndex={0}>
            <Img
              name={p.img}
              alt={`${p.name}, full length`}
              width={1920}
              height={2400}
              sizes={GALLERY_SIZES}
              priority
              className={`${styles.big} ${styles.r45}`}
            />
            {p.gallery.map((g, i) => (
              <Img
                key={`${g}-${i}`}
                name={g}
                alt={`Fabric detail ${i + 1}`}
                width={800}
                height={800}
                sizes={GALLERY_SIZES}
                widths={DETAIL_WIDTHS}
                className={styles.r11}
              />
            ))}
          </div>

          <div className={styles.buy} id="buy">
            <div className={styles.crumb} id="crumb">
              <Link to="/collection">All pieces</Link> /{' '}
              <Link to={`/collection?cat=${p.cat}`}>{CATEGORY_LABELS[p.cat] ?? p.cat}</Link>
            </div>
            <h1 id="p-name">{p.name}</h1>
            <div className={styles.price} id="p-price">
              {price}
            </div>

            <div className={styles.rowLabel}>
              <span>Colour</span>
              <span className="muted txt" id="p-colour-name">
                {p.colour.name}
              </span>
            </div>
            <Swatches id="p-swatch" colours={[p.colour]} selected={p.colour.name} compact />

            <div id="fit" ref={fitRef}>
              <div className={styles.rowLabel}>
                <span>Size</span>
                <a href="#fit-guide" id="guide-link" onClick={openGuide}>
                  Size guide
                </a>
              </div>
              <SizeChips sizes={p.sizes} selected={size} onSelect={setSize} />

              <div id="len-block" hidden={!needLen}>
                <div className={styles.rowLabel}>
                  <span>Length (inches)</span>
                  <span className="muted txt" id="len-sel">
                    {len !== null ? `${len} in` : 'Choose a length'}
                  </span>
                </div>
                <LengthRuler lengths={p.lengths} selected={len} onSelect={setLen} />
              </div>

              <button type="button" className={styles.tryOn} onClick={() => openSheet('tryon')}>
                <Icon name="camera" size={19} />
                <span>Try it on live</span>
              </button>
            </div>

            <Button block id="add" disabled={!ready} onClick={doAdd}>
              {label}
            </Button>
            <TextAnchor
              className="mt16"
              id="wa"
              href={waLink(fitMessage(p.name, size, len))}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about fit on WhatsApp
            </TextAnchor>
            <div className={styles.save}>
              <TextButton id="save" aria-pressed={saved} onClick={() => wish.toggle(p.id)}>
                {saved ? 'Saved' : 'Save for later'}
              </TextButton>
            </div>

            <dl className={styles.facts} id="facts" aria-label="Coverage facts">
              {p.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.deliv} id="deliv">
              <span className="diamond" />
              <span id="deliv-text">{deliv.short}</span>
            </div>

            <div className={styles.acc}>
              <Accordion title="Fabric and care">
                Fabric and care details are added with each piece&apos;s product data.
              </Accordion>
              <Accordion
                id="fit-guide"
                title="Size and length guide"
                open={guideOpen}
                onToggle={setGuideOpen}
              >
                {guideText(p)}
              </Accordion>
              <Accordion title="Delivery and exchanges">{deliv.more}</Accordion>
            </div>
          </div>
        </div>

        <section className={styles.wear} aria-labelledby="wear-h">
          <SectionHead>
            <h2 id="wear-h">Wear it with</h2>
          </SectionHead>
          <ProductGrid id="wear" products={wear} columns="two" />
        </section>
      </main>

      <TryOnSheet
        productName={p.name}
        category={p.cat}
        colour={p.colour.hex}
        semiSheer={p.sheer === 'Semi-sheer'}
        size={size}
        lengths={p.lengths}
        length={len}
        needLength={needLen}
        sizes={p.sizes}
        onSizeChange={setSize}
        onLengthChange={setLen}
        addDisabled={!ready}
        addLabel={label}
        onAdd={doAdd}
      />

      <div className={styles.stickyBar} id="sticky" hidden={stickyHidden} data-print-hide>
        <div>
          <div className={styles.stName}>{p.name}</div>
          <div className={`muted ${styles.stPrice}`}>{price}</div>
        </div>
        <Button className={styles.stCta} id="add2" disabled={!ready} onClick={doAdd}>
          {label}
        </Button>
      </div>
    </>
  );
}
