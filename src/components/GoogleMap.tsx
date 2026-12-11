interface GoogleMapProps {
  className?: string
  height?: string
}

/**
 * GoogleMap
 * ---------
 * Embeds an interactive Google Map centered on the exact coordinates
 * of La Colongette. Uses the no-API-key embed endpoint so it works out
 * of the box.
 */
export default function GoogleMap({ className = '', height = '420px' }: GoogleMapProps) {
  const latitude = '-19.871282'
  const longitude = '47.0433286'

  return (
    <div className={className} style={{ height }}>
      <iframe
        title="La Colongette Antsirabe — Localisation"
        src={`https://www.google.com/maps?q=${latitude},${longitude}&z=16&hl=fr&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-md"
      />
    </div>
  )
}
