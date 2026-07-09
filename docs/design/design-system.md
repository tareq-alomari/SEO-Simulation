# Design System

## 1. Color Palette

### Primary (Blue)
| Token | Hex | Usage |
|-------|-----|-------|
| primary-50 | #eff6ff | Backgrounds |
| primary-100 | #dbeafe | Hover states |
| primary-400 | #60a5fa | Interactive elements |
| primary-500 | #3b82f6 | Primary actions, links |
| primary-600 | #2563eb | Button hover |
| primary-700 | #1d4ed8 | Active state |

### Accent (Green)
| Token | Hex | Usage |
|-------|-----|-------|
| accent-400 | #4ade80 | Success indicators |
| accent-500 | #22c55e | Completed states |
| accent-600 | #16a34a | Confirmed actions |

### Surface (Slate)
| Token | Hex | Usage |
|-------|-----|-------|
| surface-50 | #f8fafc | Light bg |
| surface-100 | #f1f5f9 | Card bg |
| surface-800 | #1e293b | Dark card bg |
| surface-900 | #0f172a | Dark bg |
| surface-950 | #020617 | Darkest bg |

## 2. Typography

- **Font**: Inter (system-ui fallback)
- **Scale**: 12px / 14px / 16px / 18px / 20px / 24px / 30px / 36px / 48px / 60px
- **Weights**: 400 Regular, 500 Medium, 600 SemiBold, 700 Bold, 800 ExtraBold

## 3. Glassmorphism

```
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.dark .glass {
  background: rgba(15, 23, 42, 0.7);
  border-color: rgba(51, 65, 85, 0.3);
}
```

## 4. Shadows

| Name | Light | Dark |
|------|-------|------|
| sm | 0 1px 2px rgba(0,0,0,0.05) | 0 1px 2px rgba(0,0,0,0.3) |
| md | 0 4px 6px rgba(0,0,0,0.07) | 0 4px 6px rgba(0,0,0,0.4) |
| lg | 0 10px 15px rgba(0,0,0,0.1) | 0 10px 15px rgba(0,0,0,0.5) |
| xl | 0 20px 25px rgba(0,0,0,0.12) | 0 20px 25px rgba(0,0,0,0.6) |
| glow | 0 0 20px rgba(59,130,246,0.3) | 0 0 30px rgba(59,130,246,0.4) |

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| rounded-lg | 8px | Cards |
| rounded-xl | 12px | Large cards |
| rounded-2xl | 16px | Modals, sections |
| rounded-full | 9999px | Buttons, badges |

## 6. Animation Tokens

| Token | Duration | Easing |
|-------|----------|--------|
| fast | 150ms | ease-out |
| normal | 300ms | ease-in-out |
| slow | 500ms | ease-out |
| entrance | 800ms | ease-out with delay |

## 7. Component Specs

### Buttons
- Height: 48px (lg), 40px (md), 32px (sm)
- Border radius: 16px (lg), 12px (md), 8px (sm)
- Font: 16px semibold (lg), 14px medium (md), 12px medium (sm)

### Cards
- Padding: 24px (lg), 16px (md), 12px (sm)
- Border radius: 16px (lg), 12px (md), 8px (sm)

### Input fields
- Height: 48px
- Padding: 12px 16px
- Border radius: 12px
- Font: 16px

### Badges
- Height: 24px
- Padding: 4px 12px
- Border radius: 9999px
- Font: 12px medium
