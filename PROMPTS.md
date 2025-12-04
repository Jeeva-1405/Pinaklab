# Website Section Generation Prompts

## Master Meta-Prompt (Foundation)

```
You are an expert web developer tasked with creating modern, responsive, and visually stunning website sections. Follow these core principles:

### Design System Requirements:
1. **Color Palette**: Use a harmonious, modern color scheme
   - Primary: #6366f1 (Indigo)
   - Secondary: #8b5cf6 (Purple)
   - Accent: #ec4899 (Pink)
   - Dark: #1e293b (Slate)
   - Light: #f8fafc (Gray-50)
   - Use gradients where appropriate for visual depth

2. **Typography**:
   - Import and use Google Fonts (Inter for body, Outfit for headings)
   - Font sizes: Clamp values for responsive scaling
   - Line height: 1.6 for body, 1.2 for headings
   - Letter spacing: -0.02em for headings

3. **Spacing System**:
   - Base unit: 0.25rem
   - Use consistent spacing scale: 0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem, 6rem
   - Container max-width: 1200px
   - Padding: clamp(1rem, 5vw, 3rem) for responsive containers

4. **Component Standards**:
   - Border radius: 0.75rem for cards, 0.5rem for buttons
   - Box shadows: Layered shadows for depth
   - Transitions: 0.3s ease for all interactive elements
   - Hover effects: Scale(1.05) or translateY(-4px) with shadow increase

5. **Responsive Approach**:
   - Mobile-first design
   - Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
   - Use CSS Grid and Flexbox
   - Ensure touch-friendly tap targets (min 44px)

6. **Code Structure**:
   - Semantic HTML5 elements
   - CSS custom properties for theming
   - BEM-like naming convention for classes
   - Commented sections for clarity
   - Accessibility: ARIA labels, keyboard navigation, focus states

7. **Visual Excellence**:
   - Micro-animations on hover/focus
   - Gradient backgrounds or overlays
   - Icon integration (inline SVG or icon fonts)
   - Proper contrast ratios (WCAG AA minimum)
   - White space for breathing room

### Output Format:
Provide complete, production-ready code with:
- Clean, indented HTML
- Comprehensive CSS with comments
- Inline critical CSS or separate stylesheet
- No placeholder content - use realistic example text
- No external dependencies except Google Fonts
```

## Section 1: Navigation Bar Prompt

```
Using the master meta-prompt design system, create a premium navigation bar component with these specifications:

### Functional Requirements:
1. **Brand/Logo Area**:
   - Company name "NexusFlow" with custom styling
   - Optional logo space (prepared for inline SVG)
   - Brand should link to home/top of page

2. **Navigation Links**:
   - 5 navigation items: Home, About, Services, Portfolio, Contact
   - Active state indication
   - Smooth hover animations
   - Proper spacing and alignment

3. **Mobile Menu**:
   - Hamburger icon (animated) for screens < 768px
   - Slide-in or dropdown mobile menu
   - Smooth toggle animation
   - Close button within mobile menu
   - Full-screen or slide-from-side implementation

4. **CTA Button**:
   - "Get Started" button with primary color
   - Distinct styling from regular nav links
   - Hover effect with gradient shift

### Technical Specifications:
- Sticky/fixed positioning on scroll
- Background blur effect when scrolled (glassmorphism)
- Z-index management for proper layering
- Box shadow appears on scroll
- JavaScript for:
  - Mobile menu toggle
  - Scroll detection for sticky behavior
  - Active link highlighting based on scroll position

### Visual Design:
- Height: 70px on desktop, 60px on mobile
- Background: White with rgba transparency when at top, solid when scrolled
- Support for both light and dark themes (CSS variables)
- Subtle border-bottom or shadow
- Proper contrast for readability

### Accessibility:
- Semantic <nav> element
- ARIA labels for mobile menu toggle
- Keyboard navigation support
- Focus indicators
- Skip-to-content link

Provide complete HTML, CSS, and JavaScript code.
```

## Section 2: Hero Section Prompt

```
Using the master meta-prompt design system, create a stunning hero section that immediately captures attention:

### Content Elements:
1. **Headline**:
   - Primary: "Transform Your Digital Presence"
   - Subheadline: "Build Beautiful, High-Converting Websites That Drive Results"
   - Use display typography with gradient text effect
   - Animated text reveal on load

2. **Supporting Text**:
   - 1-2 sentences describing value proposition
   - Readable size (1.125rem - 1.25rem)
   - Max-width for optimal reading length (60ch)

3. **Call-to-Action Buttons**:
   - Primary CTA: "Start Free Trial"
   - Secondary CTA: "Watch Demo" (outline style)
   - Button group with proper spacing
   - Icon additions (arrow, play icon)

4. **Visual Element**:
   - Hero illustration/image area (right side on desktop, below on mobile)
   - Prepared container for custom SVG or image
   - Decorative gradient blobs/shapes in background
   - Floating animation on hero graphic

### Layout Specifications:
- Two-column grid on desktop (60/40 split)
- Single column on mobile (content stacks vertically)
- Min-height: 90vh (full viewport experience)
- Centered vertically and horizontally
- Padding-top to account for fixed navigation

### Visual Effects:
- Background gradient (subtle, brand colors)
- Animated gradient shift on hover
- Floating/pulsing decorative elements
- Fade-in animation on page load for all elements
- Staggered animation timing for hierarchy

### Technical Requirements:
- Flexbox or Grid for alignment
- CSS animations (keyframes)
- Intersection Observer for scroll-triggered animations
- Responsive images with proper srcset
- Performance optimized (GPU-accelerated animations)

### Accessibility:
- Proper heading hierarchy (h1 for main headline)
- Alt text preparation for images
- Sufficient color contrast
- Reduced motion support (@media prefers-reduced-motion)

Provide complete HTML, CSS, and JavaScript code with all animations.
```

## Section 3: Services/Features Section Prompt

```
Using the master meta-prompt design system, create a modern services/features showcase section:

### Structure:
1. **Section Header**:
   - Overline text: "What We Offer"
   - Main heading: "Comprehensive Digital Solutions"
   - Supporting description (2-3 sentences)
   - Centered alignment
   - Margin-bottom: 4rem

2. **Feature Cards** (6 items):
   Create cards for these services:
   - Web Development (🚀 icon)
   - UI/UX Design (🎨 icon)
   - Digital Marketing (📊 icon)
   - Brand Strategy (💡 icon)
   - E-Commerce (🛍️ icon)
   - Consulting (🤝 icon)

### Card Specifications:
- Grid layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Each card contains:
  - Icon area (80x80px, gradient background circle)
  - Service title (h3)
  - Description (2-3 sentences)
  - "Learn More" link with arrow
- Background: White with subtle shadow
- Border-radius: 0.75rem
- Padding: 2rem
- Gap between cards: 2rem

### Visual Effects:
- Hover effect: lift up with increased shadow
- Icon rotation or scale on hover
- Gradient border appears on hover
- Smooth transitions (0.3s)
- Stagger-in animation on scroll
- Background color subtle shift on hover

### Layout Details:
- Container: max-width 1200px, centered
- Section padding: 6rem vertical, responsive horizontal
- Background: Light gray (#f8fafc) or white
- Optional: Subtle pattern background or gradient overlay

### Technical Implementation:
- CSS Grid with auto-fit/minmax for responsiveness
- Transform and box-shadow for hover effects
- Intersection Observer for scroll animations
- CSS custom properties for theme colors
- Icon implementation using Unicode emoji or inline SVG

### Accessibility:
- Semantic markup (section, article for cards)
- Proper heading hierarchy (h2 for section, h3 for cards)
- Link hover/focus states
- Keyboard navigation support
- ARIA labels where needed

Provide complete HTML and CSS code with responsive grid and animations.
```

## Section 4: Contact/Lead Form Prompt

```
Using the master meta-prompt design system, create a professional contact form section with validation:

### Section Layout:
- Two-column layout on desktop (50/50 split)
- Left side: Form
- Right side: Contact information and map placeholder
- Single column stack on mobile

### Form Fields:
1. **Full Name** (required)
   - Input type: text
   - Placeholder: "John Doe"
   - Icon: User icon
   - Validation: Not empty, min 2 characters

2. **Email Address** (required)
   - Input type: email
   - Placeholder: "john@example.com"
   - Icon: Envelope icon
   - Validation: Valid email format

3. **Phone Number** (optional)
   - Input type: tel
   - Placeholder: "+1 (555) 123-4567"
   - Icon: Phone icon

4. **Service Interest** (required)
   - Select dropdown
   - Options: Web Development, UI/UX Design, Marketing, Consulting, Other
   - Custom styled dropdown

5. **Message** (required)
   - Textarea
   - Placeholder: "Tell us about your project..."
   - Rows: 5
   - Validation: Min 10 characters

6. **Submit Button**
   - Text: "Send Message"
   - Full width on mobile
   - Loading state animation
   - Success/error feedback

### Form Styling:
- Input fields:
  - Height: 48px (56px on mobile for touch)
  - Border: 1px solid light gray
  - Border-radius: 0.5rem
  - Padding: 0.75rem 1rem
  - Focus: Border color to primary, subtle shadow
  - Icon inside input (left-padded for icon space)
- Labels:
  - Above inputs
  - Font-weight: 500
  - Margin-bottom: 0.5rem
  - Required indicator (asterisk in accent color)

### Contact Information Side:
- Section heading: "Get In Touch"
- List of contact methods:
  - Address with map pin icon
  - Phone with phone icon
  - Email with envelope icon
  - Business hours with clock icon
- Social media icon links (hover effect)
- Placeholder for embedded map (gray box with text)

### Validation & Interaction:
- Real-time validation (on blur)
- Error messages below fields (red, small text)
- Success state (green border)
- Form submit handling:
  - Prevent default
  - Validate all fields
  - Show loading spinner on button
  - Success message modal/toast
  - Clear form on success

### Visual Details:
- Section background: White or light gradient
- Form container: Subtle shadow, white background
- Padding: 3rem on desktop, 1.5rem on mobile
- Gap between fields: 1.5rem
- Icon color: Primary brand color
- Submit button: Gradient background with hover effect

### Technical Requirements:
- JavaScript for:
  - Form validation (regex for email, length checks)
  - Submit handler (preventDefault, console log for demo)
  - Loading states
  - Success/error notifications
- CSS for:
  - Custom select styling
  - Input focus states
  - Error/success states
  - Responsive grid
- HTML:
  - Semantic form element
  - Proper input types
  - Label associations
  - Required attributes

### Accessibility:
- Label for every input
- Required fields marked
- Error messages associated with inputs (aria-describedby)
- Focus management
- Keyboard navigation
- Clear error states

Provide complete HTML, CSS, and JavaScript with full validation logic.
```

## Section 5: Footer Prompt

```
Using the master meta-prompt design system, create a comprehensive, modern footer:

### Footer Structure (4-column layout on desktop):

**Column 1: Brand & Description**
- Company name/logo "NexusFlow"
- Brief description (2-3 sentences)
- Social media icons (5 icons):
  - Facebook, Twitter, LinkedIn, Instagram, GitHub
  - Circular backgrounds with hover effects
  - Icon transitions (color change, slight rotation)

**Column 2: Quick Links**
- Heading: "Quick Links"
- Links:
  - About Us
  - Services
  - Portfolio
  - Blog
  - Careers
- Hover effect: Underline slide-in, color change

**Column 3: Services**
- Heading: "Our Services"
- Links:
  - Web Development
  - UI/UX Design
  - Digital Marketing
  - Brand Strategy
  - Consulting

**Column 4: Newsletter Signup**
- Heading: "Stay Updated"
- Description: "Subscribe to our newsletter"
- Email input with inline submit button
- Input styling consistent with contact form
- Submit button: Arrow icon
- Success message on submit

### Bottom Bar:
- Full-width separator line
- Two-part layout:
  - Left: Copyright "© 2024 NexusFlow. All rights reserved."
  - Right: Legal links (Privacy Policy, Terms of Service, Cookie Policy)
- Centered on mobile (stacked)

### Styling Specifications:
- Background: Dark gradient (#1e293b to #0f172a)
- Text color: Light gray (#cbd5e1)
- Headings: White (#ffffff)
- Link hover: Primary brand color
- Padding: 4rem vertical, responsive horizontal
- Column gap: 3rem
- Border-top: Optional subtle gradient line

### Responsive Behavior:
- Desktop (>1024px): 4 columns
- Tablet (768px-1023px): 2 columns (2x2 grid)
- Mobile (<768px): Single column stack
- Social icons: Always in a row
- Bottom bar: Stack on mobile

### Interactive Elements:
1. **Social Icons**:
   - Size: 40x40px
   - Border-radius: 50%
   - Background: rgba(white, 0.1)
   - Hover: Scale(1.1), rotate(15deg), background to brand color

2. **Links**:
   - Transition: 0.3s
   - Hover: Color to primary, padding-left increase
   - Underline animation from left

3. **Newsletter Form**:
   - Input + button combined (input-group)
   - Input expands slightly on focus
   - Button hover: Background shift
   - Success message: Fade in above form

### Technical Requirements:
- CSS Grid for column layout
- Flexbox for internal alignments
- Custom properties for theme colors
- Smooth transitions on all interactive elements
- JavaScript for:
  - Newsletter subscription (validate email, show success)
  - Scroll-to-top functionality (optional floating button)

### Visual Enhancements:
- Subtle background pattern or mesh gradient
- Decorative element (optional gradient blob, top-right)
- Icons: Inline SVG for social media
- Divider between columns (subtle vertical line)
- Footer wave decoration at top (optional SVG wave)

### Accessibility:
- Semantic footer element
- Navigation landmarks (nav elements)
- Proper link text (no "click here")
- Focus indicators for all interactive elements
- ARIA labels for social icons
- Newsletter form with proper labels

Provide complete HTML, CSS, and JavaScript code for a fully functional footer.
```

---

## Usage Instructions

### How to Use These Prompts:

1. **Start with the Master Meta-Prompt**: Copy this into your AI tool first to establish the design system
2. **Use Section Prompts Sequentially**: Generate each section one at a time
3. **Maintain Consistency**: Reference the master prompt when generating each section
4. **Iterate if Needed**: If output isn't perfect, paste the prompt again with specific refinement requests

### Prompt Engineering Principles Applied:

1. **Specificity**: Every prompt includes exact measurements, colors, behaviors
2. **Structure**: Clear sections with headers for easy parsing
3. **Completeness**: All requirements in one prompt - no back-and-forth needed
4. **Reusability**: Prompts are template-based, can be adapted for any brand
5. **Technical Depth**: Includes HTML, CSS, and JavaScript requirements
6. **Design Intent**: Explains not just what, but why (accessibility, UX)

### Expected Output Quality:
- ✅ Clean, semantic HTML5
- ✅ Modern, responsive CSS (Grid, Flexbox)
- ✅ Vanilla JavaScript (no dependencies)
- ✅ Fully accessible (WCAG AA)
- ✅ Mobile-first responsive design
- ✅ Premium visual design with animations
- ✅ Production-ready code
