export default function CountryFlag({ code, className = 'h-5 w-5' }) {
  const flag = (() => {
    switch (code) {
      case 'it':
        return (
          <>
            <rect width="12" height="36" fill="#009246" />
            <rect x="12" width="12" height="36" fill="#fff" />
            <rect x="24" width="12" height="36" fill="#ce2b37" />
          </>
        )
      case 'es':
        return (
          <>
            <rect width="36" height="36" fill="#aa151b" />
            <rect y="9" width="36" height="18" fill="#f1bf00" />
            <circle cx="13" cy="18" r="2.5" fill="#aa151b" />
          </>
        )
      case 'fr':
        return (
          <>
            <rect width="12" height="36" fill="#0055a4" />
            <rect x="12" width="12" height="36" fill="#fff" />
            <rect x="24" width="12" height="36" fill="#ef4135" />
          </>
        )
      case 'de':
        return (
          <>
            <rect width="36" height="12" fill="#181818" />
            <rect y="12" width="36" height="12" fill="#dd0000" />
            <rect y="24" width="36" height="12" fill="#ffce00" />
          </>
        )
      default:
        return (
          <>
            <rect width="36" height="36" fill="#fff" />
            {[0, 6, 12, 18, 24, 30].map(y => (
              <rect key={y} y={y} width="36" height="3" fill="#b22234" />
            ))}
            <rect width="19" height="18" fill="#3c3b6e" />
            {[4, 9, 14].flatMap(x => [4, 9, 14].map(y => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="#fff" />
            )))}
          </>
        )
    }
  })()

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-brown-900/10 ${className}`}
    >
      <svg
        viewBox="0 0 36 36"
        className="block h-full w-full scale-[1.06]"
        focusable="false"
      >
        {flag}
      </svg>
    </span>
  )
}
