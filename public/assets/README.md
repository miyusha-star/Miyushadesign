# Assets Folder

Replace the placeholder SVG files with your actual images from Figma.

## Export from Figma

1. Open your Figma file
2. Select each image layer (profile photo, hero image, project thumbnails, logos)
3. In the right sidebar, find the **Export** section
4. Add export config: **PNG** or **SVG** at 1x or 2x
5. Click **Export** and save to this folder with these names:
   - `profile.png` - Profile/avatar image
   - `hero.png` - Hero section image
   - `project.png` - Project thumbnail
   - `meet-miyu.png` - Meet Miyu section image
   - `vfitter-logo.png` - VFitter University logo
   - `arta-logo.png` - Arta logo

## Quick export (bulk)

1. Select all image layers in Figma
2. **File → Export** (Shift+Cmd+E on Mac)
3. Save to this folder and rename to match above

After adding your images, update the extensions in `src/app/App.tsx` from `.svg` to `.png` if needed.
