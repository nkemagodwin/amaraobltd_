import React from 'react'

export default function Topbar() {
  return (
    <div>
      <a href="#main-content" class="absolute -top-full left-2 bg-[#E6B855] text-[#060256] font-bold py-2 px-5 z-10000 rounded-b-md transition-all focus:top-0 no-underline">Skip to content</a>
        {/* Toast Container  */}
        <div id="toastContainer" className="fixed bottom-6 right-6 z-9999 flex flex-col gap-3" aria-live="polite"></div>
          
          {/* Top bar */}

          <div className="bg-[#060256] text-white/90 text-sm py-2.5 z-50 relative">
  <div className="max-w-7xl mx-auto px-5 flex flex-wrap justify-between items-center gap-2">
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <span><i class="fas fa-envelope text-[#E6B855] mr-1"></i> info@amaraoblt.co.uk</span>
      <a href="tel:+442071234567" class="hover:text-[#E6B855] transition"><i class="fas fa-phone-alt text-[#E6B855] mr-1"></i> 020 7123 4567</a>
      <span className="ml-0 sm:ml-2"><i class="fas fa-clock text-[#E6B855] mr-1"></i> Mon-Fri: 8:00 - 18:00</span>
    </div>
    <div className="flex gap-3 text-base">
      <a href="#" aria-label="Facebook" class="hover:text-[#E6B855]"><i class="fab fa-facebook-f"></i></a>
      <a href="#" aria-label="Twitter" class="hover:text-[#E6B855]"><i class="fab fa-twitter"></i></a>
      <a href="#" aria-label="Instagram" class="hover:text-[#E6B855]"><i class="fab fa-instagram"></i></a>
      <a href="#" aria-label="LinkedIn" class="hover:text-[#E6B855]"><i class="fab fa-linkedin-in"></i></a>
    </div>
  </div>
</div>
    </div>
  )
}