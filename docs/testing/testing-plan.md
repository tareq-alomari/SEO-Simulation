# Testing Plan

## 1. Unit Tests

### Simulation Engine (useSimulation)

| Test Case | Expected | Method |
|-----------|----------|--------|
| Initial state is idle | stage === 'idle', progress === 0 | Assert initial values |
| runSimulation sets stage to publish | stage === 'publish' | Call runSimulation, check stage |
| restart resets all state | stage === 'idle', pages all gray | Call restart, verify state |
| quickSearch filters results | results.length <= sampleResults.length | Call with query, check filtered |
| All pages start with status gray | pages.every(p => p.status === 'gray') | Initial state check |
| Pages get crawled during simulation | pages.some(p => p.crawled) | Wait for crawling stage |

### Stage Components

| Test Case | Expected |
|-----------|----------|
| StagePublish renders 5 page cards | 5 card elements rendered |
| StageCrawling shows correct page count | Counter matches crawled pages |
| StageRanking renders 12 factors | 12 factor bars rendered |
| StageSERP renders featured snippet | featuredSnippet section exists |
| StageRace shows all results | Number of bars === results.length |

## 2. Integration Tests

| Scenario | Steps | Expected |
|----------|-------|----------|
| Full simulation flow | Start → Wait for all stages | All 9 stages complete |
| SEO toggle affects ranking | Disable SEO → Run sim → Check score | Score lower than with SEO |
| Language switch | Click AR → Check text | Arabic text displayed, RTL applied |
| Theme toggle | Click theme button → Check colors | Dark → Light or Light → Dark |
| Dashboard changes | Modify speed → Restart → Check result | New speed reflected in ranking |

## 3. Responsive Tests

| Breakpoint | Width | Expected Layout |
|------------|-------|-----------------|
| Mobile | 375px | Single column, stacked cards |
| Tablet | 768px | 2-column grid, side panel moves |
| Desktop | 1280px | 4-column layout, sticky sidebar |

## 4. Accessibility Tests

| Requirement | Test | Standard |
|-------------|------|----------|
| Keyboard nav | Tab through all interactive elements | WCAG 2.1 |
| ARIA labels | Check all buttons/images have labels | WCAG 2.1 |
| Color contrast | Text vs background ≥ 4.5:1 | WCAG AA |
| Reduced motion | prefers-reduced-motion disables animations | WCAG 2.2 |

## 5. Performance Tests

| Metric | Target |
|--------|--------|
| First Contentful Paint (FCP) | < 1.5s |
| Largest Contentful Paint (LCP) | < 2.5s |
| First Input Delay (FID) | < 100ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Bundle size (gzipped) | < 200KB |

## 6. Manual Test Checklist

- [ ] Landing page loads with animated background
- [ ] Clicking "Start Simulation" navigates to /simulation
- [ ] Clicking "Publish" starts the animation
- [ ] Internet stage shows canvas particles
- [ ] Googlebot crawling updates pages 1 by 1
- [ ] Crawl graph shows connected nodes
- [ ] Index data populates correctly
- [ ] Ranking factors display with animation
- [ ] Search accepts text and suggestion clicks
- [ ] Race animation shows bars competing
- [ ] SERP displays all rich features
- [ ] SEO toggle enables/disables controls
- [ ] Dashboard changes affect simulation
- [ ] Stats update in real-time
- [ ] Dark/light mode toggles correctly
- [ ] Arabic/English switch works with RTL
- [ ] Mobile responsive layout is usable
- [ ] Restart resets everything to idle

## 7. Tools

- **Unit testing**: Vitest + React Testing Library
- **E2E testing**: Playwright or Cypress
- **Accessibility**: axe-core, Lighthouse
- **Performance**: Lighthouse, Web Vitals
