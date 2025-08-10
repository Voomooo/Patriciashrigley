
QUICK START

1) Open index.html in a browser.
2) Put your images into /assets/img/
3) Edit /assets/images.json to list your images for the Gallery page.
   Example item:
   {
     "src": "assets/img/your-file-name.jpg",
     "title": "Title of Work",
     "year": "2025",
     "caption": "Medium. Any note.",
     "alt": "Short description for accessibility"
   }
4) Edit text in the HTML pages (About, Exhibitions, Works).
5) When ready, upload the folder to any web host (GitHub Pages, Netlify, etc.).

NOTES
- No build tools; plain HTML/CSS/JS.
- The gallery loads images from images.json; update that file to control order.
- Replace the placeholder images with your real files.
