// Svelte action: set a background image only when the element nears the
// viewport, so photos far down the page don't download on first load.
// Usage: <div use:lazyBg={'/images/casaselva/14.webp'}>
//        <section use:lazyBg={{ src: '/images/casaselva/5.webp', overlay: 'linear-gradient(...)' }}>
export function lazyBg(node, param) {
  const { src, overlay } = typeof param === 'string' ? { src: param } : param
  const apply = () => {
    node.style.backgroundImage = overlay ? `${overlay}, url('${src}')` : `url('${src}')`
  }

  if (typeof IntersectionObserver === 'undefined') {
    apply()
    return {}
  }

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      apply()
      io.disconnect()
    }
  }, { rootMargin: '400px 0px' })
  io.observe(node)

  return { destroy: () => io.disconnect() }
}
