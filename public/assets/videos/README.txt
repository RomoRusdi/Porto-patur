OPTIONAL — you usually DON'T need this folder.

The site now uses a LIGHTWEIGHT approach for video work:
  • a small poster thumbnail in /assets/images/thumbs/  (the preview)
  • an `href` in src/data/content.ts pointing to where the video lives
    (Google Drive / YouTube / Instagram / TikTok). Clicking opens it in a new tab.

That keeps the page fast and means no large video files need hosting here.

Only use this folder if you specifically want a video to PLAY INSIDE the site
(in a modal) instead of opening externally. To do that, drop an .mp4 here and
set the matching `src` (and leave `href` empty) in content.ts. Example names:
  showreel.mp4, coretax-teaser.mp4, company-profile.mp4, jsterp.mp4, ...
