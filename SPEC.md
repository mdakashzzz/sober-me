# Unity Bridge - Global Harm Reduction & Recovery PWA

## Project Overview

**Project Name**: Unity Bridge
**Type**: Progressive Web App (PWA)
**Core Functionality**: A compassionate harm reduction and recovery support platform providing dual-mode content (Recovery & Growth / Harm Reduction), substance education, legal guidance, and wellness resources.
**Target Users**: Individuals on recovery journeys, harm reduction practitioners, healthcare providers, and supporters in South Asia (India, Bangladesh, Pakistan) and global audiences.

---

## UI/UX Specification

### Layout Structure

**Navigation**: Bottom navigation bar (mobile-first)
- Home, Recovery, Harm Reduction, Encyclopedia, Exercise Vault
- Sticky Emergency Help button (top-right, always visible)

**Page Sections**:
1. Landing/Mode Selection
2. Recovery Dashboard
3. Harm Reduction Hub
4. Encyclopedia (searchable)
5. Exercise Vault (guided routines)
6. Settings (language toggle)

**Responsive Breakpoints**:
- Mobile: < 640px (primary focus)
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette**:
- Primary: `#2D7A8C` (Calm Teal)
- Secondary: `#4A9E7D` (Soft Sage Green)
- Accent: `#E8A87C` (Warm Sand)
- Background: `#F7FAF9` (Soft White)
- Surface: `#FFFFFF` (Pure White)
- Text Primary: `#1F2937` (Charcoal)
- Text Secondary: `#6B7280` (Muted Gray)
- Warning: `#D97706` (Amber)
- Danger: `#DC2626` (Alert Red)
- Success: `#059669` (Recovery Green)

**Typography**:
- Headings: `"DM Sans", sans-serif` - Bold
- Body: `"DM Sans", sans-serif` - Regular
- Sizes: H1: 2rem, H2: 1.5rem, H3: 1.25rem, Body: 1rem, Small: 0.875rem
- RTL support for Urdu

**Spacing System**:
- Base unit: 4px
- Standard margins: 16px (mobile), 24px (tablet), 32px (desktop)
- Card padding: 16px
- Section gaps: 24px

**Visual Effects**:
- Card shadows: `0 2px 8px rgba(0,0,0,0.08)`
- Hover lift: `translateY(-2px)` with shadow increase
- Transitions: 200ms ease-out
- Rounded corners: 12px (cards), 8px (buttons), 24px (pills)

### Components

**Buttons**:
- Primary: Teal background, white text
- Secondary: Outlined teal
- Danger: Red for emergency actions
- States: default, hover (brighten 10%), active (darken 5%), disabled (50% opacity)

**Cards**:
- Exercise cards with progress indicators
- Substance info cards
- Emergency protocol cards

**Input Fields**:
- Search inputs with icons
- Radio/checkbox for mode selection

**Navigation**:
- Bottom tab bar with icons and labels
- Active state indicator (teal underline)

**Emergency Button**:
- Floating action button, top-right
- Red with pulse animation
- Links to country-specific helplines

---

## Functionality Specification

### 1. Language System (i18n)

**Supported Languages**:
- English (en)
- Bangla (bn)
- Hindi (hi)
- Urdu (ur)

**Implementation**:
- Language toggle in header
- All content stored in translation JSON files
- Persist language choice to localStorage

### 2. Geolocation & Country Detection

**Detection Method**:
- Browser Geolocation API with IP fallback
- Manual country override option

**Supported Countries** (with simulated data):
- Bangladesh (BD)
- India (IN)
- Pakistan (PK)
- United Kingdom (UK)
- United States (US)

### 3. Mode Selection (Landing)

**Mode A: Recovery & Growth**:
- Daily exercise dashboard
- Meditation prompts
- Progress tracking
- Streak system

**Mode B: Harm Reduction**:
- Safety protocols
- Dos and Don'ts
- Emergency procedures
- Local harm reduction resources

### 4. Encyclopedia System

**Features**:
- Searchable substance list
- Detailed descriptions per substance
- Country-specific popularity indicators
- Danger level indicators

**Substances Covered**:
- Alcohol
- Tobacco/Nicotine
- Cannabis
- Opioids (Heroin, Morphine)
- Benzodiazepines
- Cocaine
- Amphetamines
- MDMA/Ecstasy
- LSD
- Ketamine
- GHB
- Inhalants

### 5. Interaction Checker

**Functionality**:
- Select 2+ substances
- Check for dangerous combinations
- Display warning levels (Safe, Caution, Danger, Life-threatening)

**Reference Data**: Drug interaction matrix

### 6. Legal Compass

**Features**:
- Legal status per substance per country
- Applicable laws/acts display
- Risk level indicators
- "Casual but Wise" safety suggestions

**Legal Systems**:
- Bangladesh: Drugs and Cosmetics Act, Narcotics Control Act
- India: NDPS Act, state-specific laws
- Pakistan: Control of Narcotic Substances Act
- UK: Misuse of Drugs Act
- US: Controlled Substances Act

### 7. Exercise Vault

**Categories**:
- Stretching routines (5-15 min)
- Cardio basics (10-20 min)
- Breathing exercises (2-10 min)
- Meditation sessions (5-30 min)

**Progress Tracking**:
- Completed exercises logged
- Streak counter
- Weekly goals

### 8. Emergency Help System

**Functionality**:
- Country-based helpline numbers
- Quick-dial button
- Local emergency services link
- Safety tips display

### 9. Data Privacy

**Storage**:
- All data in localStorage only
- No server communication
- Export/delete data option in settings

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] App loads with calming teal/sage color scheme
- [ ] Language toggle visible in header
- [ ] Emergency button pulses red, top-right
- [ ] Bottom navigation appears on all internal pages
- [ ] Cards have subtle shadows and rounded corners

### Functional Requirements
- [ ] Can switch between 4 languages
- [ ] Can select Recovery or Harm Reduction mode
- [ ] Geolocation detects country (or prompts manual selection)
- [ ] Encyclopedia search returns filtered results
- [ ] Interaction checker identifies dangerous combinations
- [ ] Legal status displays country-specific information
- [ ] Exercise progress persists in localStorage
- [ ] Works offline after initial load

### PWA Requirements
- [ ] Has manifest.json
- [ ] Has service worker
- [ ] Installable on mobile devices
- [ ] Has app icons

---

## Technical Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS 4
- **State**: React hooks + Context API
- **Storage**: localStorage
- **Build**: Bun
- **PWA**: next-pwa or custom service worker