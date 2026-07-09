# CalcHub - Technical Specification

## Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "three": "^0.172.0",
    "gsap": "^3.12.0",
    "@studio-freight/lenis": "^1.0.0",
    "lucide-react": "^0.468.0",
    "recharts": "^2.15.0"
  }
}
```

## Component Inventory

### Layout (shared)
| Component | Source | Notes |
|-----------|--------|-------|
| Header | Custom | Sticky nav with logo, links, search icon |
| Footer | Custom | Multi-column links organized by category |
| Layout | Custom | Wraps pages, initializes Lenis |

### Pages
| Page | Route | Description |
|------|-------|-------------|
| HomePage | `/` | Hero with fluid canvas, category grid, popular tools |
| CategoryPage | `/category/:slug` | Lists all calculators in a category |
| CalculatorPage | `/calculator/:slug` | Individual calculator detail + tool |
| AboutPage | `/about` | About CalcHub |
| PrivacyPage | `/privacy` | Privacy policy |
| TermsPage | `/terms` | Terms of use |
| NotFoundPage | `*` | 404 page |

### Sections (page-specific)
| Component | Used On | Notes |
|-----------|---------|-------|
| FluidHero | HomePage | Hero with Three.js fluid canvas + glass text overlay |
| CategoryGrid | HomePage | 2-column bento grid of categories |
| PopularTools | HomePage | Horizontal scroll of top calculators |
| CategoryList | CategoryPage | Grid of calculator cards for a category |
| CalculatorBanner | CalculatorPage | Circular text carousel hero |
| CalculatorInterface | CalculatorPage | Two-column: calculator + info |
| EditorialTextReveal | Multiple | GSAP scroll-driven text reveal |
| CircularTextCarousel | CalculatorPage | CSS 3D rotating text ring |

### Reusable Components
| Component | Source | Used By |
|-----------|--------|---------|
| CalculatorCard | Custom | CategoryGrid, PopularTools, CategoryList |
| SearchModal | Custom | Header (CMD+K) |
| GlassTextOverlay | Custom (Three.js) | FluidHero |

### Fully Implemented Calculators (15+)
| Calculator | Category | Complexity |
|-----------|----------|------------|
| ScientificCalculator | Math | High (full keypad + display) |
| MortgageCalculator | Financial | High (amortization schedule) |
| BMICalculator | Fitness & Health | Low |
| LoanCalculator | Financial | Medium |
| CompoundInterestCalculator | Financial | Medium |
| PercentageCalculator | Math | Low |
| AgeCalculator | Other | Low |
| CalorieCalculator | Fitness & Health | Medium |
| FractionCalculator | Math | Medium |
| RetirementCalculator | Financial | Medium |
| AutoLoanCalculator | Financial | Medium |
| TaxCalculator | Financial | Medium |
| InvestmentCalculator | Financial | Medium |
| InflationCalculator | Financial | Low |
| SalaryCalculator | Financial | Medium |
| RandomNumberGenerator | Math | Low |
| TimeCalculator | Other | Low |
| DateCalculator | Other | Low |
| GPACalculator | Other | Low |
| TipCalculator | Other | Low |

### Calculator Shell (placeholder UI for remaining ~180 calculators)
A generic calculator wrapper that shows the calculator name, description, category icon, and a "Coming Soon" state with the formula/context info.

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Fluid Solver Canvas | Three.js | Custom ping-pong FBO with 2 shader passes | High |
| Liquid Glass Text Overlay | Three.js | Shader using alpha texture + fluid state | High |
| Editorial Text Reveal | GSAP + ScrollTrigger | SplitText word split, 3D transform timeline | Medium |
| Circular Text Carousel | CSS | 3D rotateX infinite animation | Low |
| Smooth Scroll | Lenis | Global initialization | Low |
| Page Transitions | CSS | Opacity fade 0.2s | Low |
| Card Hover Effects | CSS | Border glow, scale transform | Low |
| Custom Cursor | React + CSS | Tracked mouse position, scale on interactive hover | Low |

## State & Logic

### Calculator Registry (Data Architecture)
All 200+ calculators stored as a structured array with:
```typescript
interface Calculator {
  slug: string;
  name: string;
  description: string;
  category: CategorySlug;
  component?: string; // React component name for functional calculators
  formula?: string;
  tags?: string[];
}
```

### Routing
React Router v7 with route definitions mapping slugs to calculator components. A generic route handler resolves calculator slugs from the registry.

### Three.js Architecture
- FluidHero component manages the full lifecycle of Three.js renderer
- Ping-pong render targets for fluid simulation
- Pointer tracking with decay timeout
- Resize observer updates resolution uniforms
- Glass overlay renders text to offscreen canvas and uses as alpha texture

## Other Key Decisions

- **Scientific Calculator**: Built as a standalone React component with full keyboard support, display stack, and proper operator precedence. Lives in the hero on home page AND as a full page.
- **Search**: Client-side search across calculator names, descriptions, and tags. CMD+K modal.
- **No backend**: All calculations client-side. No API calls needed.
- **Responsive**: Fluid canvas scales with viewport. Grid layouts use CSS Grid with auto-fill.
