# Hemanth Narayana Gangula — Portfolio

A minimal responsive portfolio with an original SVG arc reactor, subtle blur reveals, text decoding, project artwork, experience, skills, and contact links.

## Run locally

Requires Node.js 20 or newer. No dependencies to install.

```sh
npm run dev
```

Open http://127.0.0.1:3000.

## Deploy on Vercel

Push updates to the existing repository's main branch. See [DEPLOYMENT.md](DEPLOYMENT.md) for the build, custom domain and rollback instructions.

## Edit

- `index.html`: all content, links, metadata, and the SVG reactor.
- `style.css`: colors, layout, responsive breakpoints, and animations.
- `script.js`: scroll reveals, navigation highlights, text decoding, and clipboard behavior.

Google Fonts provides DM Sans and Space Grotesk; system fonts are used if unavailable. All content and navigation work without JavaScript. Animations honor the device's reduced-motion preference. The reactor is vector artwork and needs no WebGL or video download.

## Design references

The supplied [Sahil Kumar portfolio](https://codewsahil.vercel.app/) informed the dark single-page format. This design, artwork, and implementation are original. Motion patterns are inspired by React Bits [Blur Text](https://reactbits.dev/text-animations/blur-text), [Decrypted Text](https://reactbits.dev/text-animations/decrypted-text), and [Shiny Text](https://reactbits.dev/text-animations/shiny-text), implemented here using CSS and browser APIs rather than React components. No third-party component source is copied.

Mystical Tower has an expandable explanation because no live URL was provided. Add a live link when available. TripSage and Secure Multi-Image Steganography use actual homepage screenshots in `assets/`; replace these files when the projects change. Mystical Tower retains conceptual artwork.

Body copy uses an 18px reading size, with larger navigation, labels, and controls on mobile as well as desktop. The reactor uses separated CSS 3D layers, metallic rims, a recessed core, and restrained pointer tilt; touch and reduced-motion visitors see the static perspective.
