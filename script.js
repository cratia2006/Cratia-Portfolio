/**
 * ============================================================================
 * CRATIA Portfolio & EduPortal SaaS - Interactive Script
 * Vanilla JavaScript (No heavy frameworks required)
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. CONFIGURATION (Set your details here)
     ========================================================================== */
  // Replace with your real Kenyan WhatsApp phone number (format: 254XXXXXXXXX, no plus sign or spaces)
  const WHATSAPP_PHONE_NUMBER = '254794890772';
  const RATE_PER_STUDENT_TERM = 45; // KES 45 per student / term

  /* ==========================================================================
     2. EDUPORTAL INTERACTIVE COST CALCULATOR
     ========================================================================== */
  const studentRange = document.getElementById('studentRange');
  const studentCountInput = document.getElementById('studentCountInput');
  const totalCostDisplay = document.getElementById('totalCostDisplay');
  const calculatorWhatsappBtn = document.getElementById('calculatorWhatsappBtn');
  const calcBtnText = document.getElementById('calcBtnText');

  // Format numbers to clean Kenyan Currency standard (e.g., 13,500)
  const formatKES = (amount) => {
    return new Intl.NumberFormat('en-KE').format(amount);
  };

  function updateEduPortalCalculation(studentCount) {
    // Prevent zero or negative counts
    let validCount = parseInt(studentCount, 10);
    if (isNaN(validCount) || validCount < 0) {
      validCount = 0;
    }

    const totalTermCost = validCount * RATE_PER_STUDENT_TERM;

    // 1. Update the UI total display
    if (totalCostDisplay) {
      totalCostDisplay.textContent = `KES ${formatKES(totalTermCost)}`;
    }

    // 2. Update button label
    if (calcBtnText) {
      calcBtnText.textContent = `Claim 14-Day Trial for ${formatKES(validCount)} Students on WhatsApp`;
    }

    // 3. Update WhatsApp URL with pre-filled message
    if (calculatorWhatsappBtn) {
      const message = `Hello CRATIA, I am a School Director. We have ${formatKES(validCount)} students (estimated KES ${formatKES(totalTermCost)}/term) and would like to claim our 14-Day Free Trial for EduPortal.`;
      const encodedMessage = encodeURIComponent(message);
      calculatorWhatsappBtn.href = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;
    }
  }

  // Event Listener: Range Slider Input
  if (studentRange && studentCountInput) {
    studentRange.addEventListener('input', (e) => {
      studentCountInput.value = e.target.value;
      updateEduPortalCalculation(e.target.value);
    });

    // Event Listener: Direct Number Field Input
    studentCountInput.addEventListener('input', (e) => {
      studentRange.value = e.target.value;
      updateEduPortalCalculation(e.target.value);
    });
  }

  // Initial calculation run on page load
  if (studentCountInput) {
    updateEduPortalCalculation(studentCountInput.value);
  }

  /* ==========================================================================
     3. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');

      // Swap between hamburger and close icon
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        if (window.lucide) {
          lucide.createIcons();
        }
      }
    });

    // Close the mobile menu when clicking any nav link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if (window.lucide) {
            lucide.createIcons();
          }
        }
      });
    });
  }

  /* ==========================================================================
     4. DYNAMIC FOOTER YEAR
     ========================================================================== */
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     5. NAVBAR SHADOW ON SCROLL (Polished UX)
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // Ensure Lucide icons render properly
  if (window.lucide) {
    lucide.createIcons();
  }
});