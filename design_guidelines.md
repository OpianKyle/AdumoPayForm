# Design Guidelines: Financial Products Subscription Page

## Design Approach

**Selected Approach:** Design System + Fintech Reference Hybrid
- Primary Inspiration: Stripe's checkout flows, PayPal's subscription pages, and Wise's clarity-focused approach
- Core Principle: Build trust through clarity, professionalism, and visual hierarchy
- Balance modern fintech aesthetics with South African market expectations

## Color Palette

### Light Mode
- **Primary Brand:** 217 91% 25% (deep professional blue)
- **Primary Hover:** 217 91% 20%
- **Secondary/Accent:** 142 76% 36% (financial green for success states)
- **Background:** 0 0% 100% (pure white)
- **Surface/Cards:** 220 13% 97% (subtle off-white)
- **Text Primary:** 222 47% 11% (near black)
- **Text Secondary:** 215 14% 34% (muted slate)
- **Border:** 220 13% 91%
- **Error/Warning:** 0 84% 60% (trust red for alerts)

### Dark Mode
- **Primary Brand:** 217 91% 60%
- **Background:** 222 47% 11%
- **Surface:** 217 33% 17%
- **Text Primary:** 0 0% 98%
- **Border:** 217 33% 25%

## Typography

**Font Families:**
- Headings: 'Inter' or 'Manrope' (Google Fonts) - modern, professional, excellent readability
- Body: 'Inter' (consistency across all text)
- Numbers/Pricing: 'Inter' with tabular-nums for alignment

**Scale:**
- Hero/Main Heading: text-4xl md:text-5xl font-bold
- Section Headings: text-2xl md:text-3xl font-semibold
- Product Titles: text-xl font-semibold
- Body Text: text-base leading-relaxed
- Small/Meta: text-sm text-secondary
- Pricing: text-3xl md:text-4xl font-bold with tabular-nums

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Consistent padding: p-6 for cards, p-8 for sections, p-4 for compact areas
- Section spacing: space-y-12 or space-y-16
- Component gaps: gap-4 (forms), gap-6 (cards), gap-8 (major sections)

**Container Strategy:**
- Max width: max-w-6xl for main content, max-w-2xl for forms
- Centered: mx-auto with px-4 sm:px-6 lg:px-8

## Component Library

### Hero Section
- Clean, professional header with company branding
- Clear value proposition: "Secure Subscription Management for Your Financial Products"
- Subtle background gradient or pattern (not distracting)
- Trust indicators: SSL badge, payment provider logos (Visa, Mastercard, Adumo)
- NO large hero image - maintain focus on transaction

### Product Selection Cards
- 2-3 column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each card shows:
  - Product name (text-xl font-semibold)
  - Clear pricing (large, bold, tabular numbers)
  - Frequency indicator (Monthly, Quarterly, etc.)
  - Feature list with checkmarks
  - Subtle hover effect (border color change, slight shadow)
- Recommended/Popular badge for featured products
- Card background: white with subtle border, shadow-sm

### Subscription Configuration Form
- Single column, max-w-2xl centered
- Logical grouping:
  1. Product Selection (radio buttons with product cards)
  2. Subscription Details (frequency dropdown, start date picker, collection day)
  3. Customer Information (name, email, mobile, contact number)
  4. Billing Address (optional expandable section)
- Input styling:
  - Clean borders: border-2 focus:border-primary
  - Generous padding: px-4 py-3
  - Clear labels above inputs (font-medium, text-sm)
  - Helper text below inputs in muted color
  - Validation states: green border (success), red border (error)

### Payment Summary Sidebar
- Sticky sidebar (hidden on mobile, shown lg:block)
- Shows:
  - Selected product with thumbnail/icon
  - Pricing breakdown (amount, frequency)
  - Collection schedule preview
  - Total/recurring amount (prominent, large)
  - Secure payment badge
- Background: subtle gray surface with border

### Security & Trust Elements
- SSL padlock icon in header
- "Secured by Adumo Online" badge near payment button
- Payment method logos (Visa, Mastercard, 3D Secure)
- Progress indicator showing current step
- Clear privacy policy and terms links

### Buttons & CTAs
- Primary: bg-primary text-white, generous padding (px-8 py-4)
- Full width on mobile, auto width on desktop
- Loading state: spinner + disabled
- Secondary: outline variant with border-2
- Clear hierarchy: "Subscribe Now" (primary), "View Details" (secondary)

### Success/Failure States
- Full-page overlays with centered content
- Success: Large checkmark icon, green accents, clear next steps
- Failure: Clear error message, support contact, retry button
- Both include transaction reference number

## Animations

**Minimal and Purposeful:**
- Form validation: subtle shake on error
- Button states: smooth color transitions (150ms)
- Card hover: gentle shadow increase
- NO loading spinners except on payment submission
- NO scroll-triggered animations

## Accessibility

- Maintain WCAG AA contrast ratios
- All form inputs properly labeled
- Clear focus states (ring-2 ring-primary)
- Error messages associated with inputs via aria-describedby
- Keyboard navigation fully supported

## Images

**NO large hero image** - this is a transaction-focused page where clarity trumps visual drama.

**Product Icons/Thumbnails:**
- Use simple, professional financial icons (chart, shield, document)
- 64x64px or 80x80px, consistent sizing
- Subtle colors matching brand palette
- Placed in product selection cards

**Trust Badges:**
- Payment provider logos (Visa, Mastercard, Adumo logo)
- SSL/security badge icons
- Placed in header and near payment button

**Illustrations (Optional):**
- Small spot illustrations for empty/error states only
- Minimal, line-art style in brand colors

## Mobile Considerations

- Stack all columns to single column
- Full-width form inputs
- Sticky footer with primary CTA button
- Collapsible sections for long forms
- Large touch targets (min 44px height)
- Summary sidebar becomes collapsible drawer at top