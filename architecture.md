# Architecture and design

## Design direction

**Afterglow Studio**: an atmospheric dark portfolio with ultraviolet accents, as confirmed in the project Blueprint.

- **Core principles:** luminous but readable; expressive editorial hierarchy; make projects feel like polished experiments; lightweight motion that never obstructs content.
- **Color philosophy:** ink-black aubergine and charcoal create a calm gallery canvas. Violet and lavender highlights signal creativity and experimentation; cool muted text protects long-form readability.
- **Layout paradigm:** editorial split hero followed by asymmetric project cards and compact stacked information sections, with an always-accessible slim navigation.
- **Signature elements:** small glowing orbital motif; pill-like technology labels; project cards with accent gradients and clear numbered markers.
- **Interaction philosophy:** interactions reveal useful content and orientation; navigation, category filters, theme toggle, and project links remain semantic and keyboard accessible.
- **Animation:** short fade/translate reveal on scroll, gentle ambient hero glow, restrained card hover lift, reduced-motion support, no looping high-distraction effects.
- **Typography:** Plus Jakarta Sans for headings and interface; readable system sans for body copy; tight oversized hero heading paired with short editorial labels.
- **Brand essence:** a curious AI/ML student turning practical ideas into useful software; thoughtful, inventive, grounded.
- **Brand voice:** direct and curious. Examples: “I build software that makes data useful.” “Four experiments. One practical mindset.”
- **Wordmark:** compact SD monogram inside a fine violet orbital ring beside the name.
- **Signature color:** luminous lavender-violet.

## Architecture

A single-page React/Vite portfolio using existing project dependencies, Lucide icons, and component-local React state. No server, database, login, or external data is required. Core content is static and derived from the supplied portfolio: hero, four projects, filtered project views, categorized skills, education, certifications, and contact links. Styling is authored in the global CSS for precise responsive visual control. The development site uses the existing static Vite command on port 3000.
