import { CakeSlice } from 'lucide-react'

function WaxSeal({ className = '' }) {
  return (
    <span className={`wax-seal ${className}`.trim()} aria-hidden="true">
      <CakeSlice className="wax-seal__mark" strokeWidth={1.7} />
    </span>
  )
}

export default WaxSeal
