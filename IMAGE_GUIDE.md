# Image guide

**No code changes needed.** Save each photo into `public/images/` using the exact file name below.
Accepted formats: `.jpg`, `.webp`, `.png`, `.jpeg` (use any one). Until a file exists, the site shows a labelled empty slot.

| File name (in `public/images/`) | Page | What to show | Size |
|---|---|---|---|
| `hero` | Home (full-screen opening) | Bright modern living room, cleaner finishing up. Keep the lower third calm: the headline sits there | 1920x1080 |
| `hero-2` | Home (right-hand diagonal panel, desktop only) | Close-up of a sparkling clean surface | 1200x1400 |
| `hero-page` | Fallback for every inner page hero (used when a page has no own photo) | Calm bright interior, soft light | 1920x700 |
| `hero-services` | Services | Cleaning kit on a bright counter: cloths, glass spray, soft brush | 1920x700 |
| `hero-gallery` | Our work | Sparkling after-clean kitchen or bathroom, glossy surfaces | 1920x700 |
| `hero-about` | About | Cleaner's hands folding a towel in a bright room (no clear faces) | 1920x700 |
| `hero-faq` | FAQ | Calm tidy home-office desk with window light | 1920x700 |
| `hero-contact` | Contact | Welcoming bright entrance hallway, fresh flowers | 1920x700 |
| `hero-book` | Book | Freshly made bed, white linen, morning light | 1920x700 |
| `services-bg` | Home (fixed backdrop of the Services section) | Calm, bright interior detail; it is darkened by an overlay | 1920x1080 |
| `service-1` | Home (showcase) + Services | Recurring House Cleaning | 1200x900 |
| `service-2` | Home (showcase) + Services | Deep Cleaning | 1200x900 |
| `service-3` | Home (showcase) + Services | Move-In / Move-Out | 1200x900 |
| `service-4` | Home (showcase) + Services | Office & Commercial | 1200x900 |
| `service-5` | Home (showcase) + Services | Airbnb Turnover | 1200x900 |
| `service-6` | Home (showcase) + Services | Post-Construction | 1200x900 |
| `why-us` | Home (people section) | Close-up of a cleaner wiping a counter, natural light | 1000x1250 |
| `cta` | Home (closing banner) | Calm, finished room with morning light | 1920x800 |
| `gallery-k1-before` / `gallery-k1-after` | Gallery | Kitchen: range and hood | 1200x800 |
| `gallery-b1-before` / `gallery-b1-after` | Gallery | Bathroom: hard-water shower | 1200x800 |
| `gallery-l1-before` / `gallery-l1-after` | Gallery | Living room: pet-hair recovery | 1200x800 |
| `gallery-c1-before` / `gallery-c1-after` | Gallery | Commercial: open-plan office | 1200x800 |
| `gallery-k2-before` / `gallery-k2-after` | Gallery | Kitchen: move-out | 1200x800 |
| `gallery-b2-before` / `gallery-b2-after` | Gallery | Bathroom: master bath | 1200x800 |
| `team` | About | Whole team, uniforms, natural light | 1600x700 |
| `team-1` to `team-4` | About | Portrait of each team member | 800x1000 |

Notes
- `service-N` follows the order of `services` in `src/config/siteConfig.ts`.
- `gallery-<id>` uses the `id` of each entry in `siteConfig.gallery`. Add an entry there and a new before/after pair appears.
- Keep files under about 300 KB each (compress at squoosh.app) for fast loading.

- Once your photos are in, set `NEXT_PUBLIC_IMAGE_EXT=jpg` (or `webp`) in the environment so the browser stops probing the other extensions.
