export default function ProductIllustration({ id, mood = 'Hot', className = 'w-24 h-24' }) {
  const isIced = mood === 'Iced';

  return (
    <div
      className={`relative shrink-0 rounded-xl bg-gradient-to-b from-[#F5F2EE] to-[#ECE6DF] border border-[#E7E1D8] flex items-center justify-center overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle studio shadow */}
      <div className="absolute bottom-2.5 w-14 h-2.5 rounded-full bg-[#3B2418]/10 blur-[2px]" />

      {id === 'c1' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Saucer */}
          <ellipse cx="40" cy="61" rx="24" ry="5" fill="#DFD8CE" />
          <ellipse cx="40" cy="60" rx="22" ry="4" fill="#FFFDFB" />
          {/* Cup handle */}
          <path d="M55 37c6 0 9 3.5 9 8s-3 8-9 8" fill="none" stroke="#FFFDFB" strokeWidth="4" strokeLinecap="round" />
          {/* Espresso demitasse cup */}
          <path d="M23 32h34l-4 24a6 6 0 0 1-6 5H33a6 6 0 0 1-6-5l-4-24z" fill="#FFFDFB" stroke="#E5DDD3" strokeWidth="1.2" />
          {/* Espresso & crema */}
          <ellipse cx="40" cy="33" rx="15" ry="4" fill="#4A2717" />
          <ellipse cx="40" cy="32.5" rx="13" ry="3" fill="#B87643" />
          <path d="M35 22c0-3 2-4 2-6M44 21c0-3 2-4 2-6" stroke="#C5B6A6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      )}

      {id === 'c2' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Glass */}
          <path d="M24 22h32l-4 40a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4l-4-40z" fill="#FAF8F5" stroke="#DDD6CC" strokeWidth="1.5" />
          {/* Dark Americano liquid */}
          <path d="M26 30h28l-3.4 31a3 3 0 0 1-3 2.8H32.4a3 3 0 0 1-3-2.8L26 30z" fill="#3E2012" />
          <ellipse cx="40" cy="30" rx="14" ry="3.2" fill="#7D4927" />
          {isIced ? (
            <>
              <rect x="31" y="28" width="9" height="8" rx="1.8" transform="rotate(-12 35 32)" fill="#E3F2FA" fillOpacity="0.82" />
              <rect x="41" y="30" width="8" height="8" rx="1.8" transform="rotate(14 45 34)" fill="#E3F2FA" fillOpacity="0.82" />
              <path d="M47 11l-4 24" stroke="#6F442B" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : (
            <path d="M35 15c0-2.5 2-3.5 2-5.5M44 15c0-2.5 2-3.5 2-5.5" stroke="#C5B6A6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          )}
        </svg>
      )}

      {id === 'c3' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {isIced ? (
            <>
              <path d="M24 22h32l-4 41a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4l-4-41z" fill="#FAF8F5" stroke="#DDD6CC" strokeWidth="1.5" />
              <path d="M26 36h28l-3 26a3 3 0 0 1-3 2.8H32a3 3 0 0 1-3-2.8l-3-26z" fill="#F2E4D4" />
              <path d="M26 30h28l-1.5 13c-5 3-10-3-14 0s-8 2-11-1l-1.5-12z" fill="#8C5332" />
              <rect x="31" y="25" width="9" height="8" rx="1.8" transform="rotate(-10 35 29)" fill="#E3F2FA" fillOpacity="0.85" />
              <rect x="42" y="26" width="8" height="8" rx="1.8" transform="rotate(15 46 30)" fill="#E3F2FA" fillOpacity="0.85" />
              <path d="M48 11l-5 24" stroke="#6F442B" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="40" cy="60" rx="24" ry="5" fill="#DFD8CE" />
              <ellipse cx="40" cy="59" rx="22" ry="4" fill="#FFFDFB" />
              <path d="M56 32c6 0 9 3.5 9 8.5s-3 8.5-9 8.5" fill="none" stroke="#FFFDFB" strokeWidth="4" strokeLinecap="round" />
              <path d="M21 28h38l-4.5 27a6 6 0 0 1-6 5H31.5a6 6 0 0 1-6-5L21 28z" fill="#FFFDFB" stroke="#E5DDD3" strokeWidth="1.2" />
              <ellipse cx="40" cy="29" rx="17" ry="4.5" fill="#B67A4B" />
              <path d="M40 26.5c2 0 4 1.5 0 4.5-4-3-2-4.5 0-4.5z" fill="#FFF9F2" />
            </>
          )}
        </svg>
      )}

      {id === 'c4' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          <ellipse cx="40" cy="60" rx="24" ry="5" fill="#DFD8CE" />
          <ellipse cx="40" cy="59" rx="22" ry="4" fill="#FFFDFB" />
          <path d="M56 33c6 0 9 3.5 9 8s-3 8-9 8" fill="none" stroke="#FFFDFB" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 30h36l-4 25a6 6 0 0 1-6 5H32a6 6 0 0 1-6-5l-4-25z" fill="#FFFDFB" stroke="#E5DDD3" strokeWidth="1.2" />
          {/* Dense microfoam dome */}
          <path d="M23 30c2-7 10-10 17-10s15 3 17 10z" fill="#F8EFE4" stroke="#E5DDD3" strokeWidth="1" />
          <ellipse cx="40" cy="30" rx="17" ry="3.8" fill="#C68E5D" fillOpacity="0.45" />
          <circle cx="36" cy="24" r="1.2" fill="#8B5A3C" />
          <circle cx="42" cy="23" r="1" fill="#8B5A3C" />
          <circle cx="45" cy="26" r="1.1" fill="#8B5A3C" />
        </svg>
      )}

      {id === 'c5' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Tall glass / mason jar style */}
          <path d="M25 22h30l-3 41a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4l-3-41z" fill="#FAF8F5" stroke="#DDD6CC" strokeWidth="1.5" />
          {/* Caramel base */}
          <path d="M28 55h24l-.7 8a3 3 0 0 1-3 2.8H31.7a3 3 0 0 1-3-2.8L28 55z" fill="#C67B37" />
          {/* Milk layer */}
          <path d="M27 38h26l-1.5 18H28.5L27 38z" fill="#F3E6D8" />
          {/* Espresso layer */}
          <path d="M26 28h28l-1 11H27l-1-11z" fill="#6F3D22" />
          {/* Whipped cream & caramel drizzle */}
          <path d="M27 25c0-6 6-10 13-10s13 4 13 10z" fill="#FFFDF9" stroke="#E7DFD5" strokeWidth="1" />
          <path d="M32 21c3-2 6 2 9 0s4-2 7 0" stroke="#C67B37" strokeWidth="2" strokeLinecap="round" fill="none" />
          {isIced && <path d="M47 10l-4 15" stroke="#6F442B" strokeWidth="2.4" strokeLinecap="round" />}
        </svg>
      )}

      {id === 'c6' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          <path d="M25 23h30l-3 40a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4l-3-40z" fill="#FAF8F5" stroke="#DDD6CC" strokeWidth="1.5" />
          {/* Rich chocolate coffee blend */}
          <path d="M26.5 29h27l-2.5 34a3 3 0 0 1-3 2.8H32a3 3 0 0 1-3-2.8l-2.5-34z" fill="#4E2A1B" />
          {/* Cocoa swirl */}
          <path d="M29 44c5 4 9-3 14 1s6 2 8-1" stroke="#361A0E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Whipped cream dome */}
          <path d="M27 26c0-7 6-11 13-11s13 4 13 11z" fill="#FFFDF9" stroke="#E7DFD5" strokeWidth="1" />
          <path d="M35 16l4 4 4-4" stroke="#4E2A1B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {isIced && <path d="M47 10l-4 15" stroke="#6F442B" strokeWidth="2.4" strokeLinecap="round" />}
        </svg>
      )}

      {id === 'p1' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Plate */}
          <ellipse cx="40" cy="56" rx="27" ry="7" fill="#EAE3DA" />
          <ellipse cx="40" cy="54.5" rx="25" ry="6" fill="#FFFDF9" />
          {/* Golden Croissant */}
          <path d="M18 48c3-11 13-17 22-17s19 6 22 17c-4 3-9 2-12 0-3 2-7 3-10 3s-7-1-10-3c-3 2-8 3-12 0z" fill="#D9984A" stroke="#B6762C" strokeWidth="1.2" />
          <path d="M28 36c3-3 7-5 12-5s9 2 12 5" stroke="#F4C783" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M31 33l-4 15M49 33l4 15" stroke="#B6762C" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )}

      {id === 'p2' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Paper wrapper */}
          <path d="M25 40h30l-4 21H29l-4-21z" fill="#EFE4D6" stroke="#D5C4B0" strokeWidth="1.2" />
          <path d="M32 40l1 21M40 40v21M48 40l-1 21" stroke="#DFCDBA" strokeWidth="1" />
          {/* Muffin dome */}
          <path d="M22 41c0-11 8-18 18-18s18 7 18 18z" fill="#E3B375" stroke="#C89352" strokeWidth="1.2" />
          {/* Wild blueberries */}
          <circle cx="33" cy="33" r="3.2" fill="#3B456B" />
          <circle cx="44" cy="30" r="3" fill="#3B456B" />
          <circle cx="48" cy="37" r="2.8" fill="#3B456B" />
          <circle cx="38" cy="38" r="2.6" fill="#4E5B8C" />
        </svg>
      )}

      {id === 'p3' && (
        <svg viewBox="0 0 80 80" className="w-4/5 h-4/5">
          {/* Plate */}
          <ellipse cx="40" cy="56" rx="25" ry="6.5" fill="#EAE3DA" />
          <ellipse cx="40" cy="54.5" rx="23" ry="5.5" fill="#FFFDF9" />
          {/* Cookie */}
          <circle cx="40" cy="40" r="18" fill="#D59A5C" stroke="#B5793E" strokeWidth="1.4" />
          <circle cx="33" cy="34" r="2.8" fill="#462819" />
          <circle cx="46" cy="33" r="2.5" fill="#462819" />
          <circle cx="42" cy="43" r="3.1" fill="#462819" />
          <circle cx="32" cy="45" r="2.4" fill="#462819" />
          <circle cx="49" cy="46" r="2.2" fill="#462819" />
        </svg>
      )}
    </div>
  );
}

export function CategoryIcon({ category, active }) {
  const stroke = active ? '#6F442B' : '#78716C';

  if (category === 'All') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
        <rect x="5" y="6" width="11" height="11" rx="3" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
        <rect x="20" y="6" width="11" height="11" rx="3" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
        <rect x="5" y="20" width="11" height="11" rx="3" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
        <rect x="20" y="20" width="11" height="11" rx="3" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }

  if (category === 'Coffee') {
    return (
      <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
        <path d="M8 14h16l-2 12a3 3 0 0 1-3 2.5h-6a3 3 0 0 1-3-2.5L8 14z" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
        <path d="M24 16.5c3 0 4.5 1.8 4.5 4s-1.5 4-4.5 4" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M13 8.5c0-1.5 1-2 1-3M18 8.5c0-1.5 1-2 1-3" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
      <path d="M7 24c2-6 6-10 11-10s9 4 11 10c-2 2-5 1.5-6.5.5-1.5 1-3 1.5-4.5 1.5s-3-.5-4.5-1.5C12 25.5 9 26 7 24z" fill={active ? '#EAD9CD' : '#F3F1EE'} stroke={stroke} strokeWidth="1.6" />
      <path d="M13 17l-2 7M23 17l2 7" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
