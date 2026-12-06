/**
 * The sky the intro film ends in, held behind every page: a dusk gradient
 * with two bands of cloud drifting slowly at different speeds. Fixed and
 * behind everything, so it never scrolls or takes clicks. Styles live in
 * globals.css (.sky); the cloud art is in /public/sky, one set per theme.
 */
export function SkyBackdrop() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-band sky-band--far" />
      <div className="sky-band sky-band--near" />
    </div>
  );
}
