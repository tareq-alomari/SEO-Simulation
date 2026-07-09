# Architecture Diagrams

## Component Diagram

```
┌───────────────────────────────────────────────────────────────────┐
│                          RootLayout                                │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │                      Navigation                             │  │
│  │  [Logo] [Home] [Simulation] [Lang: EN/AR] [Theme: 🌙/☀️]    │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                    │
│  ┌──────────────────────────┐  ┌──────────────────────────────┐   │
│  │       Landing Page        │  │       Simulation Page        │   │
│  │  ┌────────────────────┐  │  │  ┌─────────────────────────┐ │   │
│  │  │ NetworkBackground  │  │  │  │  SimulationContainer    │ │   │
│  │  │ (Canvas Particles) │  │  │  │  ┌─────────────────┐   │ │   │
│  │  └────────────────────┘  │  │  │  │ StageIndicator  │   │ │   │
│  │  ┌────────────────────┐  │  │  │  └─────────────────┘   │ │   │
│  │  │   HeroSection      │  │  │  │  ┌─────────────────┐   │ │   │
│  │  │  - Title           │  │  │  │  │  StageRenderer  │   │ │   │
│  │  │  - Subtitle        │  │  │  │  │  (AnimatePresence) │   │ │
│  │  │  - Buttons         │  │  │  │  └─────────────────┘   │ │   │
│  │  └────────────────────┘  │  │  │  ┌─────────────────┐   │ │   │
│  │  ┌────────────────────┐  │  │  │  │  StatsCharts    │   │ │   │
│  │  │   StagesSection    │  │  │  │  └─────────────────┘   │ │   │
│  │  │  - 9 stage cards   │  │  │  │  ┌─────────────────┐   │ │   │
│  │  └────────────────────┘  │  │  │  │  SEOPanel       │   │ │   │
│  └──────────────────────────┘  │  │  └─────────────────┘   │ │   │
│                                 │  │  ┌─────────────────┐   │ │   │
│                                 │  │  │  Dashboard      │   │ │   │
│                                 │  │  └─────────────────┘   │ │   │
│                                 │  └─────────────────────────┘ │   │
│                                 └──────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

## Sequence Diagram: Full Simulation Flow

```
User          SimulationContainer     useSimulation        Stage Components
 │                    │                     │                     │
 │  Click "Start"    │                     │                     │
 │──────────────────►│                     │                     │
 │                   │  runSimulation()    │                     │
 │                   │────────────────────►│                     │
 │                   │                     │                     │
 │                   │   stage='publish'   │                     │
 │                   │◄────────────────────│                     │
 │                   │  <StagePublish />   │                     │
 │                   │─────────────────────────────────────────► │
 │                   │                     │                     │
 │  Click "Publish"  │                     │                     │
 │──────────────────►│                     │                     │
 │                   │  setStage('internet')│                    │
 │                   │────────────────────►│                     │
 │                   │  <StageInternet />  │                     │
 │                   │─────────────────────────────────────────► │
 │                   │                     │                     │
 │                   │  (Auto after 2.5s)  │                     │
 │                   │  setStage('crawling')│                    │
 │                   │────────────────────►│                     │
 │                   │  <StageCrawling />  │                     │
 │                   │─────────────────────────────────────────► │
 │                   │                     │                     │
 │                   │  Loop: 12 pages     │                     │
 │                   │  delay(400ms)       │                     │
 │                   │  updatePage(i)      │                     │
 │                   │────────────────────►│                     │
 │                   │                     │  Re-render page     │
 │                   │                     │  1 by 1 ◄───►      │
 │                   │                     │  StageCrawling      │
 │                   │                     │                     │
 │                   │  setStage('graph')  │                     │
 │                   │────────────────────►│                     │
 │                   │  ... continues through all 9 stages ...   │
 │                   │                     │                     │
 │                   │  stage='serp'       │                     │
 │                   │◄────────────────────│                     │
 │                   │  <StageSERP />      │                     │
 │                   │─────────────────────────────────────────► │
 │                   │                     │                     │
 │  Sees final SERP  │                     │                     │
 │◄──────────────────│                     │                     │
```

## State Diagram

```
                    ┌─────────┐
                    │  IDLE   │
                    └────┬────┘
                         │ Start Simulation
                         ▼
                    ┌──────────┐
              ┌────►│ PUBLISH  │◄──── Publish button
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │ INTERNET │
              │     └────┬─────┘
              │          │ Auto (2.5s)
              │     ┌──────────┐
              │     │ CRAWLING │◄──── Page-by-page loop
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │  GRAPH   │
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │ INDEXING │◄──── Progress bar
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │ RANKING  │◄──── Score gauge animation
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │  SEARCH  │◄──── User types query
              │     └────┬─────┘
              │          │ Submit query
              │     ┌──────────┐
              │     │   RACE   │◄──── Bar race animation
              │     └────┬─────┘
              │          │ Auto
              │     ┌──────────┐
              │     │   SERP   │
              │     └────┬─────┘
              │          │
              └──────────┘ (Restart)
```

## Design System Architecture

```
ThemeProvider (Context)
  ├── theme: 'dark' | 'light'
  ├── toggleTheme()
  └── localStorage persistence
       │
LanguageProvider (Context)
  ├── lang: 'ar' | 'en'
  ├── setLang()
  └── dir: 'rtl' | 'ltr'
       │
useSimulation (Hook)
  ├── stage, progress, pages, stats
  ├── rankingFactors, finalScore
  ├── searchQuery, results, seoConfig
  ├── runSimulation(), restart(), quickSearch()
  └── Timer management with useRef
```
