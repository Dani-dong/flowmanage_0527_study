# Stitch Design Specifications - CorporateModern

This document records the exact design system tokens, colors, typography, layout properties, and screen configurations extracted from the Stitch project **CorporateModern - 네이비 신뢰 문의 랜딩** (`projects/5197039726400785258`).

---

## 🎨 1. Color Palette (Material Design 3 Tokens)

| Token Name | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| `primary` | `#000613` | Main brand color (deep dark blue/black) |
| `on-primary` | `#ffffff` | Text/icons on primary background |
| `primary-container` | `#001f3f` | Dark container color |
| `on-primary-container`| `#6f88ad` | Subdued brand blue text |
| `secondary` | `#505f76` | Secondary accent (slate blue) |
| `on-secondary` | `#ffffff` | Text on secondary color |
| `secondary-container` | `#d0e1fb` | Light blue background container |
| `on-secondary-container`| `#54647a` | Slate blue text |
| `background` | `#f9f9ff` | Overall base background color |
| `on-background` | `#111c2d` | Standard dark text |
| `surface` | `#f9f9ff` | Cards and navigation background |
| `on-surface` | `#111c2d` | Text on card backgrounds |
| `surface-variant` | `#d8e3fb` | Highlight borders or accents |
| `on-surface-variant` | `#43474e` | Sub-labels, captions, secondary description text |
| `outline` | `#74777f` | Standard input border outline |
| `outline-variant` | `#c4c6cf` | Muted input borders |
| `surface-dim` | `#cfdaf2` | Darker surface tint |
| `surface-bright` | `#f9f9ff` | Elevated glowing surface background |
| `surface-container-lowest` | `#ffffff`| Pure white backgrounds for form panels |
| `surface-container-low` | `#f0f3ff` | Soft tinted card headers |
| `surface-container` | `#e7eeff` | Grid panel border tint |
| `surface-container-high` | `#dee8ff` | Scroll bars or elevated shadow plates |
| `surface-container-highest`| `#d8e3fb` | Darker highlights inside components |
| `error` | `#ba1a1a` | Form validation error text |
| `error-container` | `#ffdad6` | Error message panel background |

---

## ✍️ 2. Typography Scale

*   **Primary Font Family**: `Inter` (Sans-serif)
*   **Icons**: `Material Symbols Outlined` (filled/light options configured)

| Typography Token | Font Size | Line Height | Font Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| `headline-lg` | `48px` | `1.2` | `700` (Bold) | `-0.02em` |
| `headline-lg-mobile`| `32px` | `1.2` | `700` (Bold) | `0` |
| `headline-md` | `30px` | `1.3` | `600` (Semi-bold) | `0` |
| `headline-sm` | `24px` | `1.4` | `600` (Semi-bold) | `0` |
| `body-lg` | `18px` | `1.6` | `400` (Regular) | `0` |
| `body-md` | `16px` | `1.6` | `400` (Regular) | `0` |
| `label-md` | `14px` | `1.4` | `500` (Medium) | `0.01em` |
| `label-sm` | `12px` | `1.2` | `600` (Semi-bold) | `0` |

---

## 📐 3. Layout & Spacing

*   **Max Width**: `max-w-container-max` (`1200px`)
*   **Desktop Margin**: `px-margin-desktop` (`64px` horizontal padding)
*   **Mobile Margin**: `px-margin-mobile` (`20px` horizontal padding)
*   **Section Gap**: `mt-section-gap` (`120px` spacing between layout components)
*   **Gutter Spacing**: `gap-gutter` (`24px` gap for grid layouts)
*   **Base Unit**: `8px` (`unit`)

---

## 🎨 4. Border Radius Tokens

*   `DEFAULT`: `0.125rem` (`2px` - very sharp edges for small components)
*   `lg`: `0.25rem` (`4px` - inputs and buttons)
*   `xl`: `0.5rem` (`8px` - panels)
*   `full`: `0.75rem` (`12px` - large dialogs and card containers)

---

## 🖥️ 5. Screen Breakdown & Flow

### Desktop Screen (`6a07d7e6e24349fa89cb08da5ffe9ffc`)
*   **Device viewport**: Desktop view (rendered at `2560px` base canvas, optimized for `1280px` display).
*   **Components Included**:
    1.  **Top Navigation Bar**: Floating backdrop blur, `CorporateModern` branding, 서비스 / 프로세스 / 문의하기 / 질문 navigation triggers, 시작하기 primary call-to-action button.
    2.  **Hero Header Section**: Centered title ("성공을 위한 첫 걸음") and short descriptive subtext guiding the user to inquire.
    3.  **High-Fidelity Form Panel**: Form container featuring Name, Email, and Message text areas. Embedded with custom active borders, privacy terms consent checkbox, and a large full-width "문의주세요" trigger. Included an interactive success alert panel.
    4.  **Trust Badges Grid**: 3-column dashboard highlighting business hour details, contact emails, and headquarter locations.
    5.  **Footer Area**: Double column copyright markers, plus secondary legal policies links.

### Mobile Screen (`50043f6b198c48c5a415a192ad997683`)
*   **Device viewport**: Mobile view (`390px` width canvas).
*   **Design adaptation**: Vertical stack grid alignment, mobile-friendly touch targets, responsive font adaptation (`headline-lg-mobile` at `32px` instead of `48px`).
