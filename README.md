# Nola Club highlights update

Replace index.html, app.js, and style.css at the root of devtakahashi/nolatheiggy. Add the new media/comment-avatars.webp to the existing media folder. The other gallery and highlight media stay where they already are in the repository.

The Christmas video is added to the front of the gallery and the final slide in Links once GitHub Pages serves the MP4. The expected root filename is listed under christmasPost in app.js. If GitHub saves the video under a different name, use the exact committed filename there. The slide shows a coming-soon message while the file is unavailable.

The optional highlight artwork filenames are etsylink.webp, sunnieslink.PNG, yodasnoodlink.PNG, and fittrack.jpg. These sit at the repo root. Each link works even while its artwork is pending.

To activate the Pump.fun pill button, set data-pump-url in index.html to the full Pump.fun URL.

If you have deployed the optional shared-comment Worker, replace worker/posts.mjs with the file in this ZIP, then redeploy the existing Worker. This registers the Christmas post for shared comments and likes.
