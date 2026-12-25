const D={
 "catalogue": {
  "name": "Hairline catalogue",
  "mood": "industrial catalogue under studio light — the product is the only rich object on the page and everything else is whispered around it",
  "cols": [
   [
    "Canvas Mist",
    "#f6f8f7",
    "Page background, product photography backdrop, the dominant surface — everything else sits on this almost-white field"
   ],
   [
    "Ink Black",
    "#000000",
    "Primary body text, dominant hairline borders, footer rules — the most-used color in the system at ~1017 occurrences, functioning as the typographic anchor"
   ],
   [
    "Carbon",
    "#0f0e12",
    "Near-black with a barely-perceptible violet cast — used for dark hero bands, inverted text, and footer/divider blocks where pure black would feel too clinical"
   ],
   [
    "Steel Gray",
    "#e5e5e5",
    "Light border hairlines, nav icon fills, list dividers — the structural gray that organizes the page into ruled sections without ever calling attention to itself"
   ],
   [
    "Graphite",
    "#b2b2b2",
    "Muted secondary borders and subdued helper text — the quietest neutral, used only when a rule needs to be present but not assertive"
   ]
  ],
  "scale": [
   [
    "caption",
    "13px",
    "1.5"
   ],
   [
    "subheading",
    "19px",
    "1.15"
   ],
   [
    "heading-sm",
    "24px",
    "1.15"
   ],
   [
    "heading",
    "26px",
    "1.15"
   ],
   [
    "heading-lg",
    "40px",
    "1.11"
   ]
  ],
  "rad": [
   [
    "tags",
    "0px"
   ],
   [
    "cards",
    "0px"
   ],
   [
    "global",
    "0px"
   ],
   [
    "inputs",
    "0px"
   ],
   [
    "buttons",
    "0px"
   ]
  ],
  "dos": [
   "Use House Sans weight 100 as the default for all body copy, labels, links, and meta — it is the voice of the system; reserving weight 300 for sizes 19px+ and headings",
   "Photograph products on seamless white/gray studio backdrops and let them fill the grid cell edge-to-edge with zero padding, zero border, zero radius — the product is the card",
   "Set section gaps at 66px on the horizontal axis and use 15px as the universal element gap inside rows — these two values create the catalogue's breathing rhythm",
   "Use #0f0e12 (not pure #000000) for dark hero bands, footer blocks, and any inverted section — the slight violet cast keeps the near-black from feeling like a void",
   "Keep the palette to five neutrals: #f6f8f7 canvas, #000000 text, #0f0e12 dark surfaces, #e5e5e5 hairlines, #b2b2b2 muted text — never introduce a sixth color unless it serves a state (warning, error)",
   "Use 0px border-radius on every component — cards, buttons, inputs, tags — sharp edges are non-negotiable, they are what makes the system feel industrial rather than soft",
   "Anchor the page with hairline #e5e5e5 or #000000 rules at 1px to organize content into ruled bands rather than using background fills or shadows"
  ],
  "donts": [
   "Never use border-radius above 0px — the system is built on straight cuts, and any rounding breaks the industrial register",
   "Never use drop shadows, glows, or inset shadows — elevation is communicated through the #0f0e12 dark band, not through shadow stacks",
   "Never use weights above 300 in House Sans or above 300 in House Sans Display — the hairline quality is the system's most distinctive trait and bold weights would destroy it",
   "Never introduce gradients — the only tonal transition is the hard cut between #f6f8f7 and #0f0e12 section bands",
   "Never set body text below 13px or above 19px for running copy — the scale is deliberately compressed and the 13px floor is already daringly small",
   "Never use color as decoration — the only chromatic note (amber warning triangle) earns its presence by being the sole exception; adding a second accent dilutes the rationing",
   "Never center body paragraphs — text alignment is always left, even on light backgrounds, maintaining the technical-document reading rhythm",
   "Never add padding inside product image cells — let the photograph run to the grid edge, the seamlessness is what makes the catalogue feel like a gallery wall"
  ]
 },
 "darkroom": {
  "name": "Darkroom editorial",
  "mood": "Darkroom product editorial. A lone object floating in warm darkness, cream typography the only decoration.",
  "cols": [
   [
    "Warm Cream",
    "#ffedd7",
    "Light text on dark surfaces, inverse labels, and high-contrast captions."
   ],
   [
    "Walnut Shadow",
    "#100904",
    "Page canvas and deepest background — warm near-black, not pure black. The void behind every product reveal"
   ],
   [
    "Bark Brown",
    "#382416",
    "Elevated surface and filled button background — the one chromatic step above the canvas, used for the single solid CTA"
   ],
   [
    "Cork Border",
    "#40372e",
    "Hairline dividers, dashed section separators, subtle container borders — warmer than the canvas by one step"
   ],
   [
    "Driftwood",
    "#6c5f51",
    "Mid-tone warm gray for secondary dividers and muted structural elements — the bridge between Bark and Cream"
   ],
   [
    "Ember Accent",
    "#dc5000",
    "Orange text accent for links, tags, and emphasized short phrases."
   ],
   [
    "Pure Black",
    "#000000",
    "SVG icon fills and decorative vector elements only — never used as a background or text color"
   ]
  ],
  "scale": [
   [
    "subheading",
    "18px",
    "1"
   ],
   [
    "heading-sm",
    "24px",
    "1.09"
   ],
   [
    "body",
    "29px",
    "1.26"
   ],
   [
    "heading",
    "41px",
    "0.9"
   ],
   [
    "display",
    "51px",
    "0.9"
   ]
  ],
  "rad": [
   [
    "cards",
    "12px"
   ],
   [
    "inputs",
    "0px"
   ],
   [
    "full-round",
    "9999px"
   ],
   [
    "buttons-pill",
    "36px"
   ],
   [
    "buttons-outlined",
    "22.5px"
   ]
  ],
  "dos": [
   "Set all UI text in #ffedd7 (Warm Cream) — never use pure #fff; the warm tint is the system's signature.",
   "Use #dc5000 (Ember) only for credit lines, the \"Built by\" label, and the studio link — a single accent earns its rarity through restraint.",
   "Set type in uppercase weight 500 across the entire interface; use weight 400 / mixed case only for the 29px body copy that explains the product.",
   "Use 36px border-radius for the one filled CTA and 22.5px for outlined ghost buttons; 12px for cards; 0px for inputs and inline links — these four values are the entire radius vocabulary.",
   "Set section gaps at 100vh — each section gets its own full viewport, never compress product reveals into bands.",
   "Use 1px dashed lines in #40372 for section dividers; avoid solid dividers and avoid any divider thicker than 2px.",
   "Center the 3D product render in every void-mode section with text flanking symmetrically left and right at 18px gutters."
  ],
  "donts": [
   "Never use pure #fff for text or #000 for backgrounds — the warm cream and walnut shadow are the system; purity reads as wrong here.",
   "Never apply #dc5000 to buttons, CTAs, or interactive surfaces — the orange is editorial credit only.",
   "Never use lowercase or sentence-case for headings, nav, or labels; the only mixed-case text is the 29px body description.",
   "Never add drop shadows to cards, buttons, or sections — depth comes from the two-step surface stack (#100904 → #382416), not from blur.",
   "Never use border-radius below 12px on containers — the geometry is deliberately chunky, not sharp.",
   "Never use more than one filled button per section; restraint is the design language.",
   "Never center-align body copy — headings and body text are always left-aligned, even when flanking a centered image."
  ]
 },
 "lime": {
  "name": "Moss and lime",
  "mood": "deep moss with lime voltage. Lime sparks on a near-black forest floor, with massive blocky display type announcing every move.",
  "cols": [
   [
    "Forest Ink",
    "#163300",
    "Dominant brand dark — nav text, dark section backgrounds, primary copy on light surfaces, icon strokes, filled navigation pills. This is the brand's gravity: wherever you need weight or authority, you reach for Forest Ink"
   ],
   [
    "Lime Voltage",
    "#9fe870",
    "Green supporting accent for decorative details and low-frequency emphasis. Do not promote it to the primary CTA color"
   ],
   [
    "Spruce",
    "#054d28",
    "Secondary dark green for card surfaces, supporting iconography, and tonal depth on dark sections where Forest Ink is too heavy"
   ],
   [
    "Linen Mist",
    "#e2f6d5",
    "Pale green wash for soft highlight surfaces, tinted card backgrounds, nav hover states. A whisper of the brand green for low-emphasis containers"
   ],
   [
    "Signal Blue",
    "#0b4c72",
    "Blue supporting accent for decorative details and low-frequency emphasis"
   ],
   [
    "Alarm Red",
    "#cb272f",
    "Red supporting accent for decorative details and low-frequency emphasis. Use as a supporting accent, not as a status color"
   ],
   [
    "Charcoal",
    "#454745",
    "Primary text, body copy, dense UI — slightly warm black that feels softer than pure #000 against white"
   ],
   [
    "Obsidian",
    "#0e0f0c",
    "Display headlines, high-contrast headings, pure-black moments in nav and hero. Slightly green-tinted black, not neutral gray"
   ],
   [
    "Pebble",
    "#868685",
    "Muted secondary text, placeholder copy, icon strokes, input borders. The mid-gray that recedes"
   ],
   [
    "Slate",
    "#6a6c6a",
    "Supporting body text, helper labels, subdued iconography. One step darker than Pebble for slightly more emphasis"
   ],
   [
    "Fog",
    "#e8ebe6",
    "Card surfaces, section dividers, subtle panel backgrounds on the white canvas. Green-tinted off-white, not pure neutral"
   ],
   [
    "Paper",
    "#ffffff",
    "Page canvas, inverted card surfaces, button text on lime fill"
   ]
  ],
  "scale": [
   [
    "micro",
    "12px",
    "1.63"
   ],
   [
    "caption",
    "14px",
    "1.55"
   ],
   [
    "body-sm",
    "16px",
    "1.5"
   ],
   [
    "body",
    "18px",
    "1.5"
   ],
   [
    "body-lg",
    "25px",
    "1.3"
   ],
   [
    "subheading",
    "36px",
    "1.25"
   ],
   [
    "heading-sm",
    "45px",
    "1.1"
   ],
   [
    "heading",
    "61px",
    "1.1"
   ],
   [
    "heading-lg",
    "89px",
    "0.85"
   ],
   [
    "display",
    "105px",
    "0.85"
   ]
  ],
  "rad": [
   [
    "tags",
    "9999px"
   ],
   [
    "cards",
    "10px"
   ],
   [
    "inputs",
    "10px"
   ],
   [
    "buttons",
    "9999px"
   ],
   [
    "imageMasks",
    "1000px"
   ],
   [
    "largeCards",
    "28px"
   ],
   [
    "navSegments",
    "9999px"
   ]
  ],
  "dos": [
   "Set display headlines in House Black weight 900 with letter-spacing -3.15px at 105px; the extreme heaviness is the brand's signature — don't soften it to 700.",
   "Use Lime Voltage (#9fe870) exclusively for primary action fills and active states; one lime element per visible viewport section is usually enough.",
   "Default to 9999px radius for all buttons, tags, and nav segments — pill shapes are foundational, not decorative.",
   "Use Forest Ink (#163300) for text and dark surfaces, not pure black; the green-tinted near-black is warmer and more on-brand.",
   "Apply tight negative letter-spacing at large sizes (-0.030em at 100px+ down to -0.003em at 12px); headings should feel compact, not airy.",
   "Pair a filled primary CTA with an underlined text link as the secondary action — never two filled buttons side by side.",
   "Invert section backgrounds from white to Forest Ink to create rhythm; the lime text on dark green is the system's built-in emphasis."
  ],
  "donts": [
   "Don't use Charcoal (#454745) for display headlines — reserve Obsidian (#0e0f0c) or Forest Ink for maximum contrast at large sizes.",
   "Don't introduce gradients, drop shadows beyond hairline borders, or decorative blurs — the system is flat by design.",
   "Don't use Lime Voltage as text color on light backgrounds; its contrast is too low. It only works as fill or on dark green.",
   "Don't use sharp corners (0–4px radius) on buttons, tags, or nav elements; pills are the default shape language.",
   "Don't set display headlines in Inter — House Black 900 is the only acceptable voice for 60px+ type.",
   "Don't stack multiple lime elements close together; space them so the accent reads as a single punctuation mark.",
   "Don't use #000000 for body text; Charcoal (#454745) at 18px on white is the baseline that keeps the page from feeling harsh."
  ]
 },
 "apothecary": {
  "name": "Apothecary journal",
  "mood": "warm apothecary journal on parchment",
  "cols": [
   [
    "Terracotta Seal",
    "#b05a36",
    "Primary action buttons, eyebrow labels, active states, icon strokes, key badges — a single warm rust against cream paper, evokes clinical warmth without medical sterility; Subtle hero overlay gradient from terracotta to a lighter tan — used on hero photo treatment and decorative seals, not on UI surfaces"
   ],
   [
    "Parchment",
    "#fef9ef",
    "Page canvas and primary surface — never use pure white; this warm off-white is the system's base tone"
   ],
   [
    "Aged Paper",
    "#f5eee1",
    "Card and panel surfaces, subtle wash backgrounds — one step deeper than the canvas to create soft elevation without shadows"
   ],
   [
    "Warm Taupe",
    "#d1c9bf",
    "Hairline borders, divider lines, card outlines — replaces cold gray with a tone that belongs to the cream family"
   ],
   [
    "Ink",
    "#2a2b2f",
    "Primary text, heading fills, strong borders — near-black with a barely-warm cast to harmonize with parchment rather than fight it"
   ],
   [
    "Charcoal",
    "#333333",
    "Secondary text, body copy, default icon fills, structural borders — slightly softer than Ink for reading-length passages"
   ],
   [
    "Graphite",
    "#515151",
    "Muted helper text, captions, secondary metadata — never below 14px without sufficient weight to maintain AAA contrast on parchment"
   ],
   [
    "Ash",
    "#808988",
    "Input borders, disabled state outlines, placeholder text — the only cool-leaning neutral, used only on form elements"
   ],
   [
    "Pure Black",
    "#000000",
    "SVG fill default, logo mark — reserve for vector illustration, never use as text or background"
   ]
  ],
  "scale": [
   [
    "eyebrow",
    "12px",
    "1.4"
   ],
   [
    "body-sm",
    "14px",
    "1.5"
   ],
   [
    "body",
    "16px",
    "1.5"
   ],
   [
    "body-lg",
    "18px",
    "1.4"
   ],
   [
    "subheading",
    "20px",
    "1.3"
   ],
   [
    "heading",
    "34px",
    "1.15"
   ],
   [
    "heading-lg",
    "45px",
    "1.1"
   ],
   [
    "display",
    "64px",
    "1"
   ],
   [
    "hero",
    "80px",
    "0.95"
   ],
   [
    "display-xl",
    "88px",
    "0.9"
   ]
  ],
  "rad": [
   [
    "nav",
    "12px"
   ],
   [
    "tags",
    "9999px"
   ],
   [
    "cards",
    "24px"
   ],
   [
    "pills",
    "9999px"
   ],
   [
    "inputs",
    "9999px"
   ],
   [
    "buttons",
    "40px"
   ]
  ],
  "dos": [
   "Use House Serif for all editorial headlines, always pairing roman and italic weights within the same line to create the signature typographic rhythm",
   "Set body and UI text in House Text with the global -0.023em tracking, never override it per element",
   "Default to the cream surface stack (Parchment → Aged Paper → Taupe Outline) for elevation before reaching for shadows",
   "Apply the 40px border-radius to all buttons and the 24px radius to all cards — rectangular shapes break the system's identity",
   "Reserve #b05a36 for exactly three uses: primary CTAs, eyebrow labels, and active/selected states — never as body text or large surface fills",
   "Use the terracotta bullet '·' with 16px horizontal spacing when listing inline items like diseases or categories",
   "Keep hero photography warm-toned with a dark overlay so headlines in white or parchment remain legible"
  ],
  "donts": [
   "Never use pure white (#ffffff) as a background — it kills the parchment warmth that defines the brand",
   "Don't set body text in anything other than House Text; the serif is for editorial headlines only",
   "Don't use small sharp drop shadows; elevation must come from color stepping or the two approved shadow recipes",
   "Don't apply the terracotta to large background areas, decorative blocks, or text over 24px — it overwhelms when undiluted",
   "Avoid rectangular buttons or square card corners; the rounded shape family (40px / 24px / 9999px) is non-negotiable",
   "Don't introduce a second accent color — the system is monochromatic warm with one rust accent, and a second hue breaks the apothecary mood",
   "Don't use the -0.023em tracking on the serif House Serif — it belongs only to House Text"
  ]
 }
};
