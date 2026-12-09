OTIS SITE: HOW TO EDIT

Open index.html in a browser. Keep all the folders together, in the same place.

Folders (each kind of file lives on its own)
  index.html       the page content (headings, text, sections)
  css/style.css    all the styling and animations' look
  js/              the site's own code, one job per file (see below)
  plugins/         third-party libraries. You normally never edit these
  fonts/           the three font files used by the CSS
  assets/          every image used on the page

JS files (loaded in this order)
  js/config.js         EDIT HERE: links, pricing, FAQ text, image list, and the captions under the flip/fold/tablet
  js/main.js           3D phone, scrolling cards, particle ring, menu, tabs
  js/stages.js         the scroll-driven flip, fold and tablet animation
  js/pricing-faq.js    builds the pricing card and the FAQ from config.js
  js/scrollspy.js      switches the active menu link while you scroll (edit the SPY list to change it)

Plugins
  plugins/three.min.js   Three.js r160 (3D phone and particle ring)
  plugins/lenis.min.js   Lenis 1.3.25 (smooth scrolling)
  plugins/qrcode.js      QR code generator (used when appUrl is set)

Change the pricing
  js/config.js, search "EDIT YOUR PRICING HERE": price, the text after it, the list of what is included, and the small print.
  Only the membership price is shown. The FAQ answers read the same price through {price}.

Change the FAQ
  js/config.js, search "EDIT YOUR FAQ HERE". Each category has a title and a list of [question, answer] pairs.
  Inside answers you can use {support} and {price}.
  To put the category list on the right, change data-side="left" to data-side="right" on id="fq-layout" in index.html.
  FAQ scrollbar: css/style.css, last block ("FAQ scrollbar"). Change --sb-size, --sb-thumb or --sb-thumb-hover.

Change the flip, fold, tablet and device-tab text
  Headings and paragraphs: index.html, search "foldscape" (the three scroll stages) and "devices" (the Phone/Flip/Fold/Dual-screen/Tablet tabs).
  The small captions under each device while you scroll: js/config.js, "EDIT THE DEVICE CAPTIONS HERE".

Menu active state
  js/scrollspy.js decides which menu link is lit. Active style: css/style.css, search "active link, set by js/scrollspy.js".

Change an image
  1. Easiest: save your new image into assets with the SAME file name as the one you want to replace.
  2. Or use a new file name: put the file in assets, then edit its line in js/config.js under "EDIT YOUR IMAGES HERE".
  3. Keep the same shape (width to height) as the original. Sizes are listed below.
  4. If you change the logo to a different shape, also update logo_ar (logo height divided by width).

Links, store buttons and support details: js/config.js, "EDIT YOUR LINKS HERE".

Viewing it
  Double-clicking index.html works. The 3D phone then uses a simpler CSS 3D version.
  For the full WebGL 3D phone, put the folder on a website host, or run a local server:
  open a terminal in this folder and run:  npx serve   (or use "Live Server" in VS Code).

Notes
  - Tablet image: the cards that lift apart are cut from it at fixed positions. A tablet screenshot with a different layout will show different parts of it.
  - Fold image: one screenshot of the whole unfolded screen. Trim the phone status bar off the top.
  - Flip image: a phone screenshot with the status bar trimmed, about 640 x 1350.

Images
  avatar-1.webp               240 x 240   Small avatar
  avatar-2.webp               240 x 240   Small avatar
  card-actions.webp           780 x 120   How it works
  card-budget.webp            780 x 626   A closer look
  card-cash.webp              780 x 690   A closer look
  card-credit-gauge.webp      780 x 619   Score section
  card-goals.webp             780 x 596   A closer look
  card-health.webp            780 x 474   A closer look
  card-limit-path.webp        780 x 195   How it works
  card-limit.webp             780 x 169   How it works
  card-offers.webp            780 x 584   A closer look
  card-score-bars.webp        780 x 399   Score section
  flip-dashboard.webp         640 x 1350  Flip stage screen, and the fold stage cover screen
  fold-open-dashboard.webp    1200 x 1497 Fold stage: the whole inner screen when unfolded
  logo.webp                   520 x 340   Header, footer, 3D phone back
  phone-budget.webp           756 x 1636  3D phone, showcase
  phone-dashboard.webp        756 x 1636  3D phone, showcase
  phone-goals.webp            756 x 1636  3D phone, showcase
  phone-insights.webp         756 x 1636  3D phone, showcase
  phone-offers.webp           756 x 1636  3D phone, showcase
  spare-goals.webp            640 x 1350  Not used yet (spare)
  tablet-dashboard.webp       1600 x 987  Tablet stage (and the layers that lift apart)
