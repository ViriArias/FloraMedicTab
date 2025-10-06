# Design Guidelines: Catálogo de Plantas Medicinales de Tabasco

## Design Approach
**Reference-Based Approach** - Drawing inspiration from educational platforms like National Geographic and modern botanical collections, combined with cultural elements reflecting Tabasco's tropical heritage and traditional medicine practices.

## Core Design Elements

### A. Color Palette

**Primary Colors (Dark Mode):**
- Background: 20 12% 8% (Deep charcoal with warm undertone)
- Surface: 25 10% 12% (Elevated surfaces)
- Text Primary: 40 5% 95% (Warm off-white)
- Text Secondary: 40 4% 70% (Muted warm gray)

**Accent Colors:**
- Botanical Green: 145 60% 45% (Vibrant tropical green for primary actions and plant-related elements)
- Earth Terracotta: 20 65% 55% (Warm accent for scientific validation badges and highlights)
- Tropical Sage: 150 20% 65% (Subtle green for hover states and secondary elements)

**Semantic Colors:**
- Success: 145 60% 50% (Plant health, validated information)
- Warning: 40 95% 60% (Important preparation warnings)
- Info: 195 75% 55% (Geographic location markers)

**Light Mode:**
- Background: 40 25% 98% (Warm cream)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 20 15% 15% (Deep brown-black)
- Keep same accent colors with adjusted saturation for readability

### B. Typography

**Font Families:**
- Headlines: 'Playfair Display' (Google Fonts) - Elegant serif for plant names and section titles
- Body: 'Inter' (Google Fonts) - Clean, readable sans-serif for descriptions and data
- Scientific Names: 'Crimson Text' (Google Fonts) - Italic serif for botanical nomenclature

**Scale:**
- Hero Title: text-6xl md:text-7xl, font-bold
- Plant Names: text-4xl, font-semibold
- Section Headers: text-2xl md:text-3xl, font-semibold
- Scientific Names: text-xl, italic
- Body Text: text-base md:text-lg, leading-relaxed
- Labels/Captions: text-sm, uppercase tracking-wide

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm.

**Container Strategy:**
- Max-width: max-w-7xl for main content
- Grid layouts: 12-column for desktop flexibility
- Cards/Components: p-6 md:p-8 internal padding
- Section spacing: py-16 md:py-24 between major sections
- Component gaps: gap-6 md:gap-8 for grids

**Responsive Breakpoints:**
- Mobile-first approach
- Plant grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Detail pages: Single column with max-w-4xl for readability

### D. Component Library

**Navigation:**
- Fixed header with blur backdrop (backdrop-blur-md bg-surface/80)
- Logo/brand on left with Tabasco cultural motif
- Search bar centered (prominent position)
- Filter controls and view toggles on right
- Mobile: Hamburger menu with slide-out drawer

**Plant Catalog Cards:**
- Aspect ratio 4:3 for plant images with object-cover
- Hover: Gentle lift (transform scale-105) with shadow increase
- Image overlay gradient from bottom for text readability
- Plant name in Playfair Display overlaying image
- Scientific name in smaller italic below
- Quick-info badges (location pin, validation checkmark) in top-right
- Smooth transitions (transition-all duration-300)

**Plant Detail Page Layout:**
- Full-width hero image (h-96) with gradient overlay
- Plant name and scientific name centered on hero
- Sticky sidebar navigation for sections on desktop
- Content sections with clear visual hierarchy:
  - Características (leaf icon)
  - Uso Tradicional (mortar-pestle icon)
  - Formas de Preparación (recipe book icon)
  - Ubicación Geográfica (map pin icon with interactive map)
  - Validación Científica (document icon with citation card)

**Image Upload Component (Admin):**
- Drag-and-drop zone with dashed border
- Live preview thumbnail grid
- Progress indicators for uploads
- Crop/resize tools with circular or square previews

**Scientific Validation Card:**
- Distinct styling with Earth Terracotta accent border-l-4
- Author, journal, year in structured layout
- DOI/link as clickable badge
- Abstract excerpt in collapsed/expandable section

**Filter System:**
- Floating filter panel with backdrop blur
- Checkboxes for: Traditional use categories, geographic regions, preparation methods
- Clear visual feedback for active filters
- "Limpiar filtros" button to reset

**Search Component:**
- Prominent search bar with Botanical Green accent on focus
- Auto-complete dropdown with plant thumbnails
- Search by common name, scientific name, or traditional use
- Keyboard navigation support

### E. Interactive Elements

**Buttons:**
- Primary: bg-botanical-green with white text, rounded-lg, px-6 py-3
- Secondary: border-2 border-botanical-green with green text
- On images: backdrop-blur-md bg-white/20 with white text (no hover interactions)
- Icon buttons: Circular, p-3, hover scale effect

**Cards:**
- Rounded corners: rounded-xl
- Subtle shadow: shadow-md, shadow-xl on hover
- Border: border border-surface (subtle separation)
- Background: bg-surface in dark mode, bg-white in light mode

**Animations (Minimal):**
- Fade-in on scroll for plant cards (once per session)
- Smooth color transitions on filter changes
- Gentle scale on card hover
- Page transitions: Simple fade, avoid excessive motion

## Images

**Hero Section:**
- Full-width hero image (h-screen or h-96) showcasing Tabasco's lush tropical landscape
- Overlay: gradient from transparent to dark (gradient-to-b from-transparent to-background/90)
- Centered headline: "Plantas Medicinales de Tabasco" in Playfair Display
- Subtitle describing the catalog's purpose
- Search bar prominently placed below headline

**Plant Images:**
- High-quality photographs showing plant in natural habitat
- Multiple angles per plant: whole plant, close-up of leaves/flowers, medicinal parts
- Consistent lighting and background style across catalog
- Image optimization for web (WebP format, lazy loading)

**Geographic Maps:**
- Interactive map showing Tabasco with highlighted regions where each plant grows
- Use Leaflet.js or similar library
- Custom markers with botanical green color
- Topographic style map for natural feel

**Icons:**
- Use Heroicons library via CDN (outline style for consistency)
- Custom botanical illustrations for section headers (<!-- CUSTOM ICON: botanical border decoration -->)
- Consistent 24px or 32px sizing

## Accessibility & Quality

- Maintain WCAG AA contrast ratios for all text
- Focus indicators with botanical green outline
- Alt text for all plant images describing species and features
- Keyboard navigation throughout catalog
- Screen reader-friendly semantic HTML
- Responsive images with srcset for optimal loading

## Cultural Considerations

- Respect traditional knowledge with proper attribution to local communities
- Use warm, inviting language in Spanish throughout
- Incorporate subtle Mexican design motifs (geometric patterns in borders, cultural color touches)
- Balance modern web design with cultural authenticity
- Emphasize both scientific and traditional perspectives equally

This design creates a beautiful, educational experience that honors Tabasco's medicinal plant heritage while providing modern, accessible functionality for researchers, students, and community members.