/**
 * Smoothly scrolls to a section by element id, accounting for fixed navbar offset.
 * If currently on a subpage (e.g., /privacy or /terms), redirects to the homepage anchor.
 *
 * @param {string} id - The section element ID (without '#')
 * @param {Object} [options]
 * @param {number} [options.offset=80] - Top offset in pixels (for fixed navbar height)
 * @param {Function} [options.onStart] - Callback before scrolling begins (e.g., to close mobile menu)
 */
export function scrollToSection(id, options = {}) {
    const { offset = 80, onStart } = options

    if (typeof onStart === 'function') {
        onStart()
    }

    if (typeof window === 'undefined') return

    // Redirect to home if on another page
    if (window.location.pathname !== '/') {
        window.location.href = `/#${id}`
        return
    }

    // Small delay ensures mobile menu closing animations don't alter layout calculation
    setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
            const elementPosition = element.getBoundingClientRect().top + window.scrollY
            const offsetPosition = elementPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            })
        }
    }, 50)
}
