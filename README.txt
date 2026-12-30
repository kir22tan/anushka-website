SIRF TUMHARE NAAM — A LITTLE WORLD FOR ANUSHKA
================================================
Made by Siddharth, using plain HTML, CSS and JavaScript.

OPEN THE WEBSITE
----------------
1. Extract the ZIP file.
2. Open the folder "anushka-love-page".
3. Double-click index.html (Chrome, Edge, Safari or Firefox).
4. Internet is recommended for the decorative fonts. The website itself
   works locally and does not need a server or installation.

ADD YOUR PHOTOS
---------------
The photo gallery is included but stays hidden until you add photos.

1. Copy your pictures into: assets/photos/
   Example: assets/photos/photo1.jpg, assets/photos/photo2.jpg
2. Open photos.js in a text editor.
3. Replace the empty array with entries like this:

   window.ANUSHKA_PHOTOS = [
     { src: "assets/photos/photo1.jpg", caption: "that day 💗" },
     { src: "assets/photos/photo2.jpg", caption: "my favourite smile" },
     { src: "assets/photos/photo3.jpg", caption: "us, always" }
   ];

4. Save photos.js and refresh index.html.

The gallery will appear automatically. It scrolls horizontally, supports
swiping and arrow controls, and gently advances on its own when left alone.
It pauses while someone hovers over it or touches it. Images remain local
inside the folder; nothing is uploaded anywhere.

THE FIVE-HEART TREASURE HUNT
---------------------------
There are five little hearts hidden throughout the page. Each one reveals
one of Siddharth's personal notes. Find all five to unlock the final letter.
The cursor leaves a subtle trail of petals/stars on desktop; tapping creates
a tiny bloom on touch screens.

CUSTOMISE
---------
- Edit the main letter and final unlocked letter in index.html.
- Edit the five heart messages in the `heartNotes` object in script.js.
- Edit the couplets / original Urdu nazm in index.html.
- Change colours, typography and spacing in styles.css.
- Add or remove photos through photos.js as described above.

SHARE IT
--------
You can send the ZIP through WhatsApp, Telegram or email. Ask Anushka to
extract it and open index.html. For a single clickable public link, upload
the folder to a static hosting service such as GitHub Pages or Netlify.

NOTES
-----
- No photos are preloaded; the gallery remains hidden until configured.
- The selected couplets link to their Rekhta pages for attribution/context.
- No trackers, analytics, forms, or external JavaScript libraries are used.
- Google Fonts are loaded from Google when internet is available; local
  fallback fonts are defined for offline use.
