<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use transparent botanical assets for decorations crossing section boundaries so backgrounds and text remain visible.
- Keep the story section height and both garland masks synchronized through `--historia-alto` so the side branches meet when its height changes.
- Keep the Preboda cream silhouette inset within the crossing flowers and aligned with their width, so gaps below the branches reveal the green background.
- Render ceremony petals in a pointer-transparent overlay above all section content, using section-relative container units to cover its full height.
- Render the reception section immediately after the ceremony's transparent, full-width watercolor transition and read its details from the existing reception config, so unconfirmed details are never invented.
- Render the reception's transparent watercolor transition full-width before the program on the same background, so the illustration connects the sections without a rectangular seam.
- Keep the illustrated program in its own component, mapping configured event names to transparent artwork; join consecutive images with painted watercolor stem segments sized in container units from the row height, layered behind background-colored image silhouettes so each stem ends hidden behind an image.
- Leave the envelope interior transparent once opening starts and paint the surrounding table with an outer shadow, so the opened envelope reveals the real cover beneath.
- Clip horizontal overflow at the document and body edges, not at individual floral section joins, so oversized botanical artwork cannot move the mobile page sideways while vertical continuity remains intact.
- Keep RSVP bus journeys as independent boolean columns mirrored in the schema, mapper and insert policy, so a guest who declines never stores a journey.
- On a successful RSVP, play the envelope send animation before the thank-you message and skip it under reduced motion, so the insert never waits on the animation.
- Close the RSVP section with a full-viewport garland painted in the cover-frame style, swaying via clipped layers of one image, so it stays seamless.
