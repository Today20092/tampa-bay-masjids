# Site structure

A page picks a layout and lists sections; sections are built from components.

| Folder                    | Holds                                                        |
| ------------------------- | ------------------------------------------------------------ |
| `src/pages/`              | Routes only: the directory, `masjids/[id]` pages (metadata plus one section), `style-guide`, `whats-new`, `masjids.json`, `llms.txt` and `sitemap.xml` |
| `src/layouts/`            | `BaseLayout.astro`, the one owner of `<html>` and global CSS |
| `src/components/layout/`  | Page frame: header, footer, head, Facebook link              |
| `src/components/sections/`| One page band each; `MasjidPage.astro` is a masjid's page body |
| `src/components/ui/`      | shadcn components                                            |
| `src/features/directory/` | The interactive masjid list, its narrow header and what each view shows |
| `src/features/style-guide/` | The style guide's interactive controls                     |
| `src/data/`               | `site.ts` and one JSON file per masjid                       |
| `src/lib/`                | Plain TypeScript with its tests                              |

| From                  | May import                                                 |
| --------------------- | ---------------------------------------------------------- |
| `pages`               | anything below                                             |
| `layouts`             | `layouts`, `components/layout`, `ui`, `data`, `lib`, styles |
| `components/layout`   | own folder, `features`, `ui`, `data`, `lib`                |
| `components/sections` | own folder, `features`, `ui`, `data`, `lib`                |
| `features/x`          | own folder, `ui`, `data`, `lib`                            |
| `components/ui`       | own folder, `lib`                                          |
| `lib`, `data`         | each other                                                 |

`pnpm lint` enforces the table (`eslint.boundaries.mjs`).

Extract a section for a band you would move as one unit; share a component on its third use, or
sooner when behaviour or accessibility must stay identical.

Deviations: `src/content.config.ts` loads the JSON files from `src/data/masjids/` instead of
`src/content/`, as the spec asks. The sitemap is the route `src/pages/sitemap.xml.ts`, not an
Astro integration.
