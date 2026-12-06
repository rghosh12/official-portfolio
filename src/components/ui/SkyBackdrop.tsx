/**
 * The sky the intro film ends in, held behind every page. Dark mode is a sea
 * of cloud under a dusk horizon; light mode is sunlit cumulus. Over the photo:
 * a slow camera push, a sun bloom that swells and settles, faint rays turning
 * from the sun, and low mist drifting across. A scrim keeps type readable.
 * Fixed and behind everything; styles in globals.css (.sky).
 */
export function SkyBackdrop() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-photo" />
      <div className="sky-glow" />
      <div className="sky-rays" />
      <div className="sky-mist" />
      <div className="sky-scrim" />
    </div>
  );
}
