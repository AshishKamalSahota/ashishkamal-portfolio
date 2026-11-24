# Your cuts go here

This folder is where the site looks for video files. No build step reads it —
a file placed here is served at `/video/<filename>`.

## Adding one

1. Export the cut **vertical, 1080 × 1920 (9:16), H.264 MP4**, and keep it
   under about 15 MB. Anything bigger takes a long time to start on a phone.
2. Name it in lowercase with hyphens: `sprint.mp4`, `creator-reel.mp4`.
3. Put the file in this folder.
4. In `src/data/site.ts`, find the clip entry and add one line:

   ```ts
   video: '/video/sprint.mp4',
   ```

5. Keep that entry's `poster` image — it is the still shown before the video
   loads and on every card in the carousel.

## What changes once a clip has a video

- The carousel still shows the poster frames while you browse.
- Opening the card (click, Enter, or the play badge) opens a player that
  streams the file with controls and sound.
- A clip with no `video` line keeps saying "still only" instead. Nothing is
  ever faked.

## Removing a clip

Delete its object from the `clips` array in `src/data/site.ts`. The carousel,
the dots and the Work grid all read from that one list, so they follow.
