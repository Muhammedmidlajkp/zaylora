# Design decisions

Three council rounds settled the main choices. The full answers and reviews are in `_archive/council-work/`. This is the short version.

## 1. Direction: Warm atelier
- **Spine:** Warm atelier. Coverage, length, cash on delivery, easy exchanges and WhatsApp help come first, because the customer is a cautious first-time buyer arriving from Instagram on a phone.
- **Borrowed from Editorial calm:** the type scale and pacing (one image per screen, nothing under 12 px, no weight 300).
- **Borrowed from Gallery minimal:** one champagne studio backdrop for product photos, and the quiet filter (sleeve, length, lining, sheerness, with a live count).
- **Signature interaction:** the fit sheet on every product page: size chips, a 52"–58" length ruler with gold-diamond ticks (purdah and overlayers), coverage facts, region-aware delivery and a pre-filled WhatsApp message.
- **Cut from version 1:** fit quiz, shop-the-look hotspots, Worn/Flat and density toggles, per-Instagram-post pages, separate craft pages, lookbook and collage, a floating WhatsApp bubble, reviews and scarcity cues.

## 2. Page structure: fewer sections, more impact
- **Homepage:** service line and header, hero with coverage chips, four featured pieces, hijab match, ordering steps with WhatsApp help, footer. The craft band stays hidden until artisan facts are confirmed.
- **Collection:** title row with category tabs, one Filter (bottom sheet on phone, drawer on desktop) with a live "Show N pieces" and a one-tap undo when nothing matches, an even grid, one closing WhatsApp line.
- **Product page:** the buy section (name, price, colour, size, length where it applies, add to bag, WhatsApp, save, coverage facts, delivery line, accordions), then "Wear it with".
- **Rules for every page:** no placeholder boxes, no visible [CONFIRM] text, no fake reviews or scarcity, the full logo at every screen size.

## 3. Photo direction
- One light, one champagne backdrop, one light colour grade. The whole garment is always visible. 4:5 is the house ratio (1:1 for details, 16:9 for the desktop hero).
- Real photographs only. Modest garments, the garment matches its category, South Asian or Gulf women where people are shown.
- Free stock is a temporary placeholder (TEMP), capped at 16 images, at most 5 with people, at most 3 on the homepage. Fallback order when no suitable photo exists: qualifying model, garment alone, hands only, fabric close-up, text-only tile, hide the section.
- Replace the TEMP photos with your own shoot before launch.

## Changes made after the council (frontend clean-up)
- The homepage "Quiet Edit" is now four fixed featured pieces with category links (no tabs), so the grid never has an empty column.
- Every product has its own page (`product.html?id=...`). Eight demo products, including two hijab items, one of which reuses a photo.
- The Arabic logo is the fixed brand asset: it is reused from the original file and never redrawn.
