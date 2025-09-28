# Design Guidelines: Trivia Battle Game

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern gaming interfaces like Discord, Twitch, and competitive gaming platforms. The design should feel energetic, competitive, and social while maintaining clarity for real-time gameplay.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (gaming-focused):
- Background: 220 15% 8% (deep dark blue-gray)
- Surface: 220 12% 12% (elevated panels)
- Primary: 142 76% 36% (vibrant green for health/success)
- Danger: 0 84% 60% (red for attacks/damage)
- Warning: 45 93% 58% (orange for charges/ammo)
- Accent: 260 60% 65% (purple for special actions)

**Light Mode** (optional fallback):
- Background: 220 20% 95%
- Surface: 0 0% 100%
- Maintain same hue relationships with adjusted lightness

### B. Typography
**Google Fonts**:
- Primary: "Inter" (clean, readable for UI text)
- Display: "Orbitron" (futuristic gaming feel for titles and scores)
- Body text: 14-16px Inter
- Headings: 18-32px Orbitron
- Player names: 16px Inter Medium

### C. Layout System
**Tailwind Spacing**: Use units of 2, 4, 6, and 8 for consistent spacing
- Containers: p-4, p-6, p-8
- Component gaps: space-y-4, gap-6
- Margins: m-2, m-4, m-8

### D. Component Library

**Game Lobby**:
- Centered game container with dark surface background
- Player cards in a responsive grid (2-3 columns on desktop, 1-2 on mobile)
- Each player card shows: avatar placeholder, name, HP bar, charge counter
- Room code display prominently at top

**Health Bars**:
- Animated progress bars with smooth HP transitions
- Green-to-red gradient based on health percentage
- Thick borders (border-2) with rounded corners (rounded-lg)
- Show current HP numerically alongside visual bar

**Player Cards**:
- Rounded rectangular cards (rounded-xl) with subtle shadows
- Distinct visual state for eliminated players (grayscale filter, reduced opacity)
- Highlight current player's card with accent border
- Avatar area with colored background based on player status

**Question Interface**:
- Large, prominent question text with high contrast
- Multiple choice buttons in a 2x2 or vertical layout
- Clear visual feedback for selected answers
- Timer visualization (progress bar or circular indicator)

**Attack Interface**:
- Target selection via clickable player cards
- Charge counter prominently displayed
- Attack button with danger styling when charges available
- Visual feedback for successful attacks (brief highlight/animation)

**Game Status**:
- Current game phase indicator (waiting, question, attacking, results)
- Player count and elimination status
- Winner/loser announcements with celebratory styling

**Rematch System**:
- Large, prominent rematch button after game completion
- Ready status indicators for each player
- Countdown timer for automatic restart

### E. Visual Treatments
- Subtle glow effects on interactive elements
- Smooth transitions for health changes and eliminations
- Card hover states with slight elevation
- Disabled states with reduced opacity and grayscale
- Success/error states with appropriate color coding

### F. Responsive Design
- Mobile-first approach with touch-friendly button sizes (min 44px)
- Stacked layout on mobile, grid layout on desktop
- Condensed player information on smaller screens
- Accessible text sizing across all devices

### G. Gaming Aesthetics
- Sharp, clean lines with gaming-inspired rounded corners
- High contrast text for readability during intense gameplay
- Competitive color scheme that feels energetic but not overwhelming
- Clear visual hierarchy for quick decision-making during timed questions

**Key Design Principle**: The interface should feel like a modern competitive game lobby - clean, responsive, and designed for quick interaction during real-time gameplay while maintaining social connection between players.