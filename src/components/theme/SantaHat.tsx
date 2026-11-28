export function SantaHat() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}christimas/gorro.png`}
      alt=""
      aria-hidden="true"
      className="santa-hat pointer-events-none absolute -left-3 -top-4 z-10 h-11 w-auto select-none drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
    />
  )
}
