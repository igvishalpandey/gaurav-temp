# Codexure rebuild study

## What the reference does

The [Socialinq homepage](https://socialinq.in/) gives visitors three ways to evaluate the agency. They can scan the work, read a breakdown of services, or go straight to a conversation.

| Stage | Evidence from the public page | Implication for Codexure |
|---|---|---|
| Header | Story, services, work grouped into portfolio and clients, team, contact, inquiry and admin links | Keep Work, Services, Products and a project CTA visible. Keep AI Agents accessible through Services. Leave internal tools out. |
| Opening | Short category and benefit statement, local positioning, WhatsApp strategy call | Say what the studio builds in the headline. Keep the existing introduction and quote paths. |
| Work and trust | Twelve distinct creative image references in repeated sets, then thirteen logo references in repeated groups | Put legible product previews near the headline. Only show logos with permission. |
| Services | Four groups covering identity, production, media buying and technology. Each expands on a discipline with concrete deliverables and a deeper link. | Pair each of Codexure’s four service areas with an example task and a relevant destination. |
| Portfolio and scale | Portfolio invitation followed by four measures of experience and reach | The extracted counters showed zero placeholders. Use verified figures rendered as text or omit them. |
| Client work | Six named projects paired with services delivered, followed by a testimonial section | Pair each preview with a task, category and project status. Reserve results and quotes for documented engagements. |
| Closing | Two consecutive project invitations, grouped navigation and local contact details | Use one closing form and a compact footer. Keep regional landing pages discoverable. |

The inquiry form asks for business email, name, phone, service and company. Its confirmation mentions a 24-hour response. The hero also offers direct messaging. No form was submitted. For Codexure, keep one consistent project action throughout and only promise response times the team can meet.

The [portfolio](https://socialinq.in/portfolio/) separates browsing from the homepage pitch. An older indexed version showed discipline filters. The [story page](https://socialinq.in/our-story/) combines founder, audience and team material with training offers. The [contact page](https://socialinq.in/contact/) includes multiple international location headings alongside the local positioning elsewhere. These indexed versions may differ in age. Keep Codexure’s studio offer and contact information consistent across routes.

## Proposed first screen

**Websites, apps and automation for your business.**

We build storefronts, customer portals and tools that take repetitive work off your team’s plate.

**Start a project** links to #contact. **Explore our work** links to /projects/.

On desktop, place the copy alongside a large Clearpath portal preview with a visible project request, its owner and its status. Below it, show Common Ground’s shopping flow and Forma Studio’s portfolio. Caption each as a concept. On mobile, stack copy, actions and one readable preview with a direct link to the gallery. Avoid requiring a swipe to discover the main action.

## Build order

1. In src/app/page.tsx replace the decorative glass loop with a project preview and move selected work before services. Use src/data/projects.ts as the source for names and descriptions. Design original preview assets before adding motion.
2. In src/components/project-card.tsx show a specific user task and project status. Reuse these cards in src/components/project-gallery.tsx. Keep the gallery’s browsing controls and give each featured example a useful destination.
3. Follow work with four services, then the existing process and HomeLead. Check whether the current app development link to the UAE page suits visitors from every market. Preserve product, regional and AI routes and existing lead delivery.
4. In src/app/globals.css retain the warm canvas and forest accent for the first prototype. Use project imagery for contrast. If previews move, offer pause and reduced motion. Keep repeated decorative items out of keyboard navigation.
5. Check at 360, 768 and 1440 pixels. Verify readable previews, keyboard navigation, visible focus, no horizontal overflow, reachable contact actions, and form error and success states with test delivery.

## Evidence limits

This study uses public page text, link targets, image references and local source files. No connected browser was available. Exact fonts, colors, spacing, motion, responsive behavior and live interactions remain unverified. Repeated images suggest looping strips but cannot establish playback or direction. Dedicated client and team routes could not be verified. Layout and motion suggestions above are original proposals.
