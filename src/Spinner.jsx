export default function Spinner({ fullPage = false, sm = false, white = false, label }) {
  const classes = [
    "spinner-ring",
    sm && "spinner-ring--sm",
    white && "spinner-ring--white",
  ]
    .filter(Boolean)
    .join(" ");

  const ring = <div className={classes} />;

  if (fullPage) {
    return (
      <div className="spinner-page">
        {ring}
        {label && <p className="spinner-label">{label}</p>}
      </div>
    );
  }

  return ring;
}
