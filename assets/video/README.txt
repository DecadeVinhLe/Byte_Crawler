cutscene.mp4         victory cutscene (web-optimised copy of Byte_Crawler_Wyrm_Has_Fallen_Cutscene_HomeEnding_v3_pixel.mp4,
                     26 s, 1920x1080, ~7 MB, audio normalised to about -18 LUFS with a -1.8 dBFS peak, no clipping)
cutscene-poster.jpg  frame shown before play
cutscene-end.jpg     bright title-card frame (23 s) shown behind the "Continue a journey" bar
Volume starts at 50% (js/result.js, VOL). To swap the video again: replace cutscene.mp4 and re-export the two jpg frames.

intro.mp4            homepage video (1280x640, 120 s). Picture from the supplied mp4; audio replaced by the MapleStory theme (first 120 s,
                     1.5 s fade-in, 4 s fade-out, loudness-normalised to -16 LUFS). Videos are paused automatically when you leave
                     the page (js/router.js, stopVideos) and are letterboxed (never cropped) in fullscreen (css/home.css).
intro-poster.jpg     frame shown before play
cutscene.mp4 is now Byte_Crawler_Wyrm_Has_Fallen_Cutscene_v5 (30 s, 1920x1080).

about.mp4            About Us video (ByteCrawler_Team_Ad_v5_20s, 20 s, 1920x1080, re-encoded for web). Set in index.html: #introVideo data-video / data-poster.
about-poster.jpg     frame shown before play
