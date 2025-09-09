export default function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <rect x="7" y="9" width="3" height="3" rx="0.6" fill="currentColor" />
      <rect x="11" y="9" width="3" height="3" rx="0.6" fill="currentColor" />
      <rect x="7" y="13" width="3" height="3" rx="0.6" fill="currentColor" />
    </svg>
  )
}
