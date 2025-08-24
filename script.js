// Navigation functionality
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle")
  const navMobile = document.querySelector(".nav-mobile")
  const navLinks = document.querySelectorAll(".nav-mobile-link")

  // Toggle mobile menu
  navToggle.addEventListener("click", () => {
    navMobile.classList.toggle("active")
    navToggle.classList.toggle("active")

    // Animate hamburger
    const hamburgers = navToggle.querySelectorAll(".hamburger")
    hamburgers.forEach((hamburger, index) => {
      if (navToggle.classList.contains("active")) {
        if (index === 0) hamburger.style.transform = "rotate(45deg) translate(5px, 5px)"
        if (index === 1) hamburger.style.opacity = "0"
        if (index === 2) hamburger.style.transform = "rotate(-45deg) translate(7px, -6px)"
      } else {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      }
    })

    // Update ARIA attributes for accessibility
    const isExpanded = navMobile.classList.contains("active")
    navToggle.setAttribute("aria-expanded", isExpanded)
    navMobile.setAttribute("aria-hidden", !isExpanded)
  })

  // Close mobile menu when clicking on links
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMobile.classList.remove("active")
      navToggle.classList.remove("active")

      // Reset hamburger
      const hamburgers = navToggle.querySelectorAll(".hamburger")
      hamburgers.forEach((hamburger) => {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      })

      // Update ARIA attributes
      navToggle.setAttribute("aria-expanded", "false")
      navMobile.setAttribute("aria-hidden", "true")
    })
  })

  // Close mobile menu when clicking outside
  document.addEventListener("click", (event) => {
    if (!navToggle.contains(event.target) && !navMobile.contains(event.target)) {
      navMobile.classList.remove("active")
      navToggle.classList.remove("active")

      // Reset hamburger
      const hamburgers = navToggle.querySelectorAll(".hamburger")
      hamburgers.forEach((hamburger) => {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      })

      // Update ARIA attributes
      navToggle.setAttribute("aria-expanded", "false")
      navMobile.setAttribute("aria-hidden", "true")
    }
  })

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    // ESC key closes mobile menu
    if (e.key === "Escape" && navMobile.classList.contains("active")) {
      navMobile.classList.remove("active")
      navToggle.classList.remove("active")
      navToggle.focus()

      // Reset hamburger
      const hamburgers = navToggle.querySelectorAll(".hamburger")
      hamburgers.forEach((hamburger) => {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      })

      // Update ARIA attributes
      navToggle.setAttribute("aria-expanded", "false")
      navMobile.setAttribute("aria-hidden", "true")
    }

    // Alt + W opens WhatsApp
    if (e.altKey && e.key.toLowerCase() === "w") {
      e.preventDefault()
      orderViaWhatsApp("Hello! I would like to know more about your products.")
    }

    // Alt + H goes to home
    if (e.altKey && e.key.toLowerCase() === "h") {
      e.preventDefault()
      window.location.href = "index.html"
    }

    // Alt + P goes to products
    if (e.altKey && e.key.toLowerCase() === "p") {
      e.preventDefault()
      window.location.href = "products.html"
    }

    // Alt + C goes to contact
    if (e.altKey && e.key.toLowerCase() === "c") {
      e.preventDefault()
      window.location.href = "contact.html"
    }
  })

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add scroll effect to header
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    if (window.scrollY > 100) {
      header.style.background = "rgba(255, 255, 255, 0.95)"
      header.style.backdropFilter = "blur(10px)"
    } else {
      header.style.background = "var(--neutral-white)"
      header.style.backdropFilter = "none"
    }
  })

  // Real-time search functionality
  const searchInput = document.getElementById("searchInput")
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchProducts(e.target.value)
    })

    // Clear search on escape key
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = ""
        searchProducts("")
        // Restore "All Products" filter
        const allButton = document.querySelector(".filter-btn[onclick=\"filterProducts('all')\"]")
        if (allButton) {
          allButton.classList.add("active")
        }
      }
    })
  }

  // Form submission handling for contact page
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit)
  }

  // Add pulse animation to WhatsApp button periodically
  const whatsappBtn = document.querySelector(".whatsapp-btn")
  if (whatsappBtn) {
    setInterval(() => {
      whatsappBtn.classList.add("pulse")
      setTimeout(() => whatsappBtn.classList.remove("pulse"), 1000)
    }, 10000) // Pulse every 10 seconds
  }
})

// WhatsApp integration with enhanced features
function orderViaWhatsApp(message) {
  const phoneNumber = "+254 798331964" // Replace with actual WhatsApp business number
  const encodedMessage = encodeURIComponent(message)
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  // Show notification before opening WhatsApp
  showWhatsAppNotification("Redirecting to WhatsApp...")

  // Add slight delay for better UX
  setTimeout(() => {
    window.open(whatsappURL, "_blank")
  }, 500)
}

// WhatsApp notification system
function showWhatsAppNotification(message) {
  // Remove existing notification if any
  const existingNotification = document.querySelector(".whatsapp-notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  // Create notification element
  const notification = document.createElement("div")
  notification.className = "whatsapp-notification"
  notification.innerHTML = `
    <div class="notification-content">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
      </svg>
      <span>${message}</span>
    </div>
  `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => notification.classList.add("show"), 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// Form validation and submission
function validateForm(form) {
  const inputs = form.querySelectorAll("input[required], textarea[required], select[required]")
  let isValid = true

  inputs.forEach((input) => {
    // Remove previous error styling
    input.classList.remove("error")

    if (!input.value.trim()) {
      input.classList.add("error")
      isValid = false
    } else {
      // Email validation
      if (input.type === "email" && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(input.value)) {
          input.classList.add("error")
          isValid = false
        }
      }

      // Phone validation (optional but if provided, should be valid)
      if (input.type === "tel" && input.value) {
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
        if (!phoneRegex.test(input.value.replace(/[\s\-$$$$]/g, ""))) {
          input.classList.add("error")
          isValid = false
        }
      }
    }
  })

  // Show error message if validation fails
  if (!isValid) {
    const firstError = form.querySelector(".error")
    if (firstError) {
      firstError.focus()
      firstError.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return isValid
}

function handleFormSubmit(event) {
  event.preventDefault()

  const form = event.target
  const formSuccess = document.getElementById("formSuccess")
  const formError = document.getElementById("formError")

  // Validate form
  if (!validateForm(form)) {
    return false
  }

  // Get form data
  const formData = new FormData(form)
  const name = formData.get("name")
  const email = formData.get("email")
  const subject = formData.get("subject")
  const message = formData.get("message")

  // Create WhatsApp message
  const whatsappMessage = `
New Contact Form Submission:
Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}
  `.trim()

  // Simulate form submission (in real implementation, you would send to a server)
  setTimeout(() => {
    // Hide form and show success message
    form.style.display = "none"
    formSuccess.style.display = "block"

    // Also send via WhatsApp
    orderViaWhatsApp(whatsappMessage)

    // Reset form after 5 seconds
    setTimeout(() => {
      form.reset()
      form.style.display = "block"
      formSuccess.style.display = "none"
    }, 5000)
  }, 1000)

  return false
}

function filterProducts(category) {
  const products = document.querySelectorAll(".product-card")
  const filterButtons = document.querySelectorAll(".filter-btn")
  const noResults = document.getElementById("noResults")
  let visibleCount = 0

  // Update active button
  filterButtons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  // Filter products
  products.forEach((product) => {
    if (category === "all" || product.dataset.category === category) {
      product.style.display = "block"
      product.style.animation = "fadeIn 0.5s ease"
      visibleCount++
    } else {
      product.style.display = "none"
    }
  })

  // Show/hide no results message
  if (visibleCount === 0) {
    noResults.style.display = "block"
  } else {
    noResults.style.display = "none"
  }
}

function searchProducts(query) {
  const products = document.querySelectorAll(".product-card")
  const noResults = document.getElementById("noResults")
  const searchTerm = query.toLowerCase()
  let visibleCount = 0

  products.forEach((product) => {
    const productName = product.querySelector("h3").textContent.toLowerCase()
    const productDescription = product.querySelector(".product-description")
      ? product.querySelector(".product-description").textContent.toLowerCase()
      : ""

    if (productName.includes(searchTerm) || productDescription.includes(searchTerm) || searchTerm === "") {
      product.style.display = "block"
      visibleCount++
    } else {
      product.style.display = "none"
    }
  })

  // Show/hide no results message
  if (visibleCount === 0 && searchTerm !== "") {
    noResults.style.display = "block"
  } else {
    noResults.style.display = "none"
  }

  // Reset filter buttons when searching
  if (searchTerm !== "") {
    const filterButtons = document.querySelectorAll(".filter-btn")
    filterButtons.forEach((btn) => btn.classList.remove("active"))
  }
}

function sortProducts(sortBy) {
  const container = document.querySelector(".products-grid")
  const products = Array.from(container.querySelectorAll(".product-card"))

  products.sort((a, b) => {
    if (sortBy === "name") {
      const nameA = a.querySelector("h3").textContent
      const nameB = b.querySelector("h3").textContent
      return nameA.localeCompare(nameB)
    } else if (sortBy === "price") {
      const priceA = Number.parseFloat(a.querySelector(".price").textContent.replace(/[^0-9.]/g, ""))
      const priceB = Number.parseFloat(b.querySelector(".price").textContent.replace(/[^0-9.]/g, ""))
      return priceA - priceB
    }
    return 0
  })

  // Re-append sorted products
  products.forEach((product) => container.appendChild(product))
}

// Animation utilities
function fadeIn(element, duration = 500) {
  element.style.opacity = "0"
  element.style.display = "block"

  let start = null
  function animate(timestamp) {
    if (!start) start = timestamp
    const progress = timestamp - start
    const opacity = Math.min(progress / duration, 1)

    element.style.opacity = opacity

    if (progress < duration) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".product-card, .feature, .about-image")
  animateElements.forEach((el) => observer.observe(el))
})

// Add CSS for enhanced WhatsApp features
const enhancedStyle = document.createElement("style")
enhancedStyle.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .error {
        border-color: #e74c3c !important;
        box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2) !important;
    }
    
    .whatsapp-btn.pulse {
        animation: pulse 1s ease-in-out;
    }
    
    .whatsapp-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: #25d366;
        color: white;
        padding: 12px 20px;
        border-radius: 25px;
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-weight: 500;
    }
    
    .whatsapp-notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .whatsapp-notification svg {
        flex-shrink: 0;
    }
    
    /* Enhanced WhatsApp button hover effects */
    .whatsapp-btn {
        position: relative;
        overflow: hidden;
    }
    
    .whatsapp-btn::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: width 0.3s ease, height 0.3s ease;
    }
    
    .whatsapp-btn:hover::before {
        width: 100%;
        height: 100%;
    }
    
    /* Keyboard navigation indicators */
    .nav-link:focus,
    .nav-mobile-link:focus,
    .btn:focus,
    .whatsapp-btn:focus {
        outline: 2px solid var(--primary-green);
        outline-offset: 2px;
    }
    
    /* Accessibility improvements */
    @media (prefers-reduced-motion: reduce) {
        .animate-in,
        .whatsapp-btn,
        .whatsapp-notification {
            animation: none !important;
            transition: none !important;
        }
    }
    
    /* High contrast mode support */
    @media (prefers-contrast: high) {
        .whatsapp-btn {
            border: 2px solid white;
        }
        
        .whatsapp-notification {
            border: 2px solid white;
        }
    }
`
document.head.appendChild(enhancedStyle)
