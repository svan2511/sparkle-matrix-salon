/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
          "on-tertiary-fixed": "#1c1b1b",
          "surface-container-lowest": "#0d0f07",
          "background": "#12140c",
          "inverse-on-surface": "#2f3128",
          "error": "#ffb4ab",
          "outline-variant": "#524345",
          "on-tertiary": "#313030",
          "secondary-container": "#af8d11",
          "secondary": "#e9c349",
          "surface": "#12140c",
          "tertiary-fixed": "#e5e2e1",
          "tertiary-fixed-dim": "#c8c6c5",
          "surface-container-highest": "#34362c",
          "error-container": "#93000a",
          "primary": "#ffb2bc",
          "on-secondary-fixed": "#241a00",
          "on-error-container": "#ffdad6",
          "surface-container-high": "#292b21",
          "on-secondary-fixed-variant": "#574500",
          "on-primary-fixed-variant": "#70343e",
          "surface-bright": "#383a30",
          "secondary-fixed-dim": "#e9c349",
          "on-primary-fixed": "#3a0915",
          "on-surface-variant": "#d7c1c3",
          "inverse-surface": "#e3e3d5",
          "inverse-primary": "#8c4b55",
          "surface-variant": "#34362c",
          "on-primary-container": "#4c1722",
          "surface-container": "#1f2017",
          "on-tertiary-fixed-variant": "#474746",
          "surface-tint": "#ffb2bc",
          "tertiary-container": "#929090",
          "tertiary": "#c8c6c5",
          "on-background": "#e3e3d5",
          "on-secondary-container": "#342800",
          "primary-fixed": "#ffd9dd",
          "on-secondary": "#3c2f00",
          "primary-container": "#c77b86",
          "outline": "#9f8c8e",
          "primary-fixed-dim": "#ffb2bc",
          "on-primary": "#551e29",
          "on-tertiary-container": "#2a2a2a",
          "surface-container-low": "#1b1c14",
          "surface-dim": "#12140c",
          "on-surface": "#e3e3d5",
          "on-error": "#690005",
          "secondary-fixed": "#ffe088"
      },
      "borderRadius": {
          "DEFAULT": "0.25rem",
          "lg": "0.5rem",
          "xl": "0.75rem",
          "full": "9999px"
      },
      "spacing": {
          "gutter": "24px",
          "container-max": "1280px",
          "unit": "8px",
          "section-padding-desktop": "120px",
          "section-padding-mobile": "64px"
      },
      "fontFamily": {
          "body-lg": ["Montserrat"],
          "display-lg-mobile": ["Playfair Display"],
          "display-lg": ["Playfair Display"],
          "body-md": ["Montserrat"],
          "label-sm": ["Montserrat"],
          "headline-md": ["Playfair Display"],
          "headline-lg": ["Playfair Display"]
      },
      "fontSize": {
          "body-lg": ["18px", { "lineHeight": "1.6", "letterSpacing": "0.01em", "fontWeight": "400" }],
          "display-lg-mobile": ["40px", { "lineHeight": "1.2", "fontWeight": "700" }],
          "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
          "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
          "label-sm": ["12px", { "lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "600" }],
          "headline-md": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
          "headline-lg": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
