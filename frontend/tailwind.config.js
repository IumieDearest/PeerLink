/** @type {import('tailwindcss').Config} */
// Tailwind setup for PeerLink.
// These colors, font sizes, spacing and corner sizes were copied from the
// Stitch design ("Academic Peer Support" design system), so every page
// can use class names like `bg-primary`, `text-on-surface` or `font-headline-lg`.
export default {
  // Tell Tailwind which files to scan for class names
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Brand colors (primary = navy, secondary = amber, tertiary = teal)
      colors: {
        "background": "#faf8ff",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "inverse-on-surface": "#eef0ff",
        "inverse-primary": "#b6c4ff",
        "inverse-surface": "#283044",
        "on-background": "#131b2e",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "on-primary": "#ffffff",
        "on-primary-container": "#90a8ff",
        "on-primary-fixed": "#00164e",
        "on-primary-fixed-variant": "#264191",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#684000",
        "on-secondary-fixed": "#2a1700",
        "on-secondary-fixed-variant": "#653e00",
        "on-surface": "#131b2e",
        "on-surface-variant": "#444651",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#4ebdb0",
        "on-tertiary-fixed": "#00201d",
        "on-tertiary-fixed-variant": "#005049",
        "outline": "#757682",
        "outline-variant": "#c5c5d3",
        "primary": "#00236f",
        "primary-container": "#1e3a8a",
        "primary-fixed": "#dce1ff",
        "primary-fixed-dim": "#b6c4ff",
        "secondary": "#855300",
        "secondary-container": "#fea619",
        "secondary-fixed": "#ffddb8",
        "secondary-fixed-dim": "#ffb95f",
        "surface": "#faf8ff",
        "surface-bright": "#faf8ff",
        "surface-container": "#eaedff",
        "surface-container-high": "#e2e7ff",
        "surface-container-highest": "#dae2fd",
        "surface-container-low": "#f2f3ff",
        "surface-container-lowest": "#ffffff",
        "surface-dim": "#d2d9f4",
        "surface-tint": "#4059aa",
        "surface-variant": "#dae2fd",
        "tertiary": "#00312c",
        "tertiary-container": "#004942",
        "tertiary-fixed": "#89f5e7",
        "tertiary-fixed-dim": "#6bd8cb"
      },
      // Corner roundness
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      // Named spacing (e.g. p-space-md, gap-gutter)
      spacing: {
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "margin": "2rem",
        "space-xl": "2.5rem",
        "gutter-mobile": "1rem",
        "space-lg": "1.5rem",
        "margin-mobile": "1rem",
        "space-xs": "0.25rem",
        "gutter": "1.5rem"
      },
      // Every text style uses the Plus Jakarta Sans font
      fontFamily: {
        "headline-lg": [
          "Plus Jakarta Sans"
        ],
        "title-md": [
          "Plus Jakarta Sans"
        ],
        "label-lg": [
          "Plus Jakarta Sans"
        ],
        "headline-sm": [
          "Plus Jakarta Sans"
        ],
        "title-sm": [
          "Plus Jakarta Sans"
        ],
        "display-lg-mobile": [
          "Plus Jakarta Sans"
        ],
        "body-lg": [
          "Plus Jakarta Sans"
        ],
        "label-sm": [
          "Plus Jakarta Sans"
        ],
        "body-sm": [
          "Plus Jakarta Sans"
        ],
        "body-md": [
          "Plus Jakarta Sans"
        ],
        "label-md": [
          "Plus Jakarta Sans"
        ],
        "display-lg": [
          "Plus Jakarta Sans"
        ],
        "headline-lg-mobile": [
          "Plus Jakarta Sans"
        ],
        "headline-md": [
          "Plus Jakarta Sans"
        ]
      },
      // Text styles: [size, { lineHeight, letterSpacing, fontWeight }]
      fontSize: {
        "headline-lg": [
          "2.25rem",
          {
            "lineHeight": "2.75rem",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "title-md": [
          "1.125rem",
          {
            "lineHeight": "1.625rem",
            "fontWeight": "600"
          }
        ],
        "label-lg": [
          "0.875rem",
          {
            "lineHeight": "1.25rem",
            "letterSpacing": "0.01em",
            "fontWeight": "600"
          }
        ],
        "headline-sm": [
          "1.25rem",
          {
            "lineHeight": "1.75rem",
            "fontWeight": "600"
          }
        ],
        "title-sm": [
          "1rem",
          {
            "lineHeight": "1.5rem",
            "fontWeight": "600"
          }
        ],
        "display-lg-mobile": [
          "2rem",
          {
            "lineHeight": "2.5rem",
            "letterSpacing": "-0.02em",
            "fontWeight": "800"
          }
        ],
        "body-lg": [
          "1.125rem",
          {
            "lineHeight": "1.75rem",
            "fontWeight": "400"
          }
        ],
        "label-sm": [
          "0.6875rem",
          {
            "lineHeight": "0.875rem",
            "letterSpacing": "0.04em",
            "fontWeight": "500"
          }
        ],
        "body-sm": [
          "0.875rem",
          {
            "lineHeight": "1.375rem",
            "fontWeight": "400"
          }
        ],
        "body-md": [
          "1rem",
          {
            "lineHeight": "1.5rem",
            "fontWeight": "400"
          }
        ],
        "label-md": [
          "0.75rem",
          {
            "lineHeight": "1rem",
            "letterSpacing": "0.025em",
            "fontWeight": "600"
          }
        ],
        "display-lg": [
          "3rem",
          {
            "lineHeight": "3.5rem",
            "letterSpacing": "-0.025em",
            "fontWeight": "800"
          }
        ],
        "headline-lg-mobile": [
          "1.75rem",
          {
            "lineHeight": "2.25rem",
            "letterSpacing": "-0.015em",
            "fontWeight": "700"
          }
        ],
        "headline-md": [
          "1.5rem",
          {
            "lineHeight": "2rem",
            "letterSpacing": "-0.01em",
            "fontWeight": "600"
          }
        ]
      },
    },
  },
  plugins: [],
};
