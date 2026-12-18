import { mount } from 'svelte'

const host = typeof window !== 'undefined'
  ? window.location.hostname.toLowerCase()
  : ''

// ?settore=<slug> previews a rigenerativa.it sector page on any host.
const settoreParam = typeof window !== 'undefined'
  && new URLSearchParams(window.location.search).has('settore')

const site = host.includes('casaselva')
  ? 'casaselva'
  : (host.includes('refactory') || host.includes('brickfactory'))
    ? 'refactory'
    : host.includes('regenerativa')
      ? 'regenerativa'
      : (host.includes('rigenerativa') || settoreParam)
        ? 'rigenerativa'
        : 'liminal'

async function boot() {
  if (site === 'casaselva') {
    document.documentElement.setAttribute('data-site', 'casaselva')
    // Start the hero photo now, in parallel with the app code, not after it.
    const preload = document.createElement('link')
    preload.rel = 'preload'
    preload.as = 'image'
    preload.href = '/images/casaselva/1.webp'
    preload.fetchPriority = 'high'
    document.head.appendChild(preload)
    document.title = 'Casa Selva — A living school for becoming more fully human'
    setMeta('description',
      'Casa Selva — a living school for becoming more fully human. A regenerative hub in the mountains near Ascoli Piceno, Italy, supporting inner work, relational depth, and stewardship of the land.')
    const [{ default: App }] = await Promise.all([
      import('./casaselva/App.svelte'),
      import('./casaselva/casaselva.css'),
    ])
    return mount(App, { target: document.getElementById('app') })
  }

  if (site === 'refactory') {
    document.documentElement.setAttribute('data-site', 'refactory')
    document.title = 'ReFactory — A co-creation space for symbiotic innovation'
    setMeta('description',
      'ReFactory — a co-creation space in the Marche region, Italy. Maker workshops, co-living community, and community-owned initiatives 10 minutes from Ascoli Piceno.')
    const [{ default: App }] = await Promise.all([
      import('./refactory/App.svelte'),
      import('./refactory/refactory.css'),
    ])
    return mount(App, { target: document.getElementById('app') })
  }

  if (site === 'regenerativa') {
    document.documentElement.setAttribute('data-site', 'regenerativa')
    const { lang } = await import('./regenerativa/i18n.js')
    document.documentElement.setAttribute('lang', lang)
    if (lang === 'it') {
      document.title = 'ReGenerativa — Una rete per la rigenerazione integrale'
      setMeta('description',
        'ReGenerativa APS/ETS connette persone, luoghi, progetti e risorse attraverso eventi ed esperienze che rigenerano la vita. Partiamo dalle Marche, con un modello replicabile in altre bioregioni.')
    } else {
      document.title = 'ReGenerativa — A network for integral regeneration'
      setMeta('description',
        'ReGenerativa APS/ETS connects people, places, projects and resources through events and experiences that regenerate life. Starting in the Marche, Italy, with a model made to grow into other bioregions.')
    }
    const [{ default: App }] = await Promise.all([
      import('./regenerativa/App.svelte'),
      import('./regenerativa/regenerativa.css'),
    ])
    return mount(App, { target: document.getElementById('app') })
  }

  if (site === 'rigenerativa') {
    document.documentElement.setAttribute('data-site', 'rigenerativa')
    const { lang } = await import('./rigenerativa/i18n.js')
    document.documentElement.setAttribute('lang', lang)
    const place = lang === 'en' ? 'Castorano (AP), Marche, Italy.' : 'Castorano (AP), Marche.'
    // Sector subdomains: edilizia.rigenerativa.it, agricoltura.rigenerativa.it, …
    const { bySlug, currentSettore } = await import('./rigenerativa/settori.js')
    const slug = currentSettore()
    if (slug) {
      const s = bySlug[slug]
      document.title = `${s.name} — Rigenerativa S.r.l.`
      setMeta('description', `${s.meta} Rigenerativa S.r.l., ${place}`)
      const [{ default: Settore }] = await Promise.all([
        import('./rigenerativa/Settore.svelte'),
        import('./rigenerativa/rigenerativa.css'),
      ])
      return mount(Settore, { target: document.getElementById('app'), props: { slug } })
    }
    if (lang === 'en') {
      document.title = 'Rigenerativa S.r.l. — Regenerating places, communities and territories'
      setMeta('description',
        `Rigenerativa S.r.l. turns abandoned and underused spaces into living, multi-purpose places: green building, agroecology, open technology and commons governance. ${place}`)
    } else {
      document.title = 'Rigenerativa S.r.l. — Rigenerazione di luoghi, comunità e territori'
      setMeta('description',
        `Rigenerativa S.r.l. trasforma spazi dismessi e sottoutilizzati in luoghi vivi e polifunzionali: bioedilizia, agroecologia, tecnologia aperta e governance dei beni comuni. ${place}`)
    }
    const [{ default: App }] = await Promise.all([
      import('./rigenerativa/App.svelte'),
      import('./rigenerativa/rigenerativa.css'),
    ])
    return mount(App, { target: document.getElementById('app') })
  }

  document.documentElement.setAttribute('data-site', 'liminal')
  const [{ default: App }] = await Promise.all([
    import('./App.svelte'),
    import('./app.css'),
  ])
  return mount(App, { target: document.getElementById('app') })
}

function setMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

// After a new deploy, a page loaded from the previous one can ask for code
// files that no longer exist, and would stay blank. Reload once to get the
// current version; the session flag stops a reload loop if it still fails.
const RELOAD_FLAG = 'reloaded-after-deploy'
function reloadOnce() {
  try {
    if (sessionStorage.getItem(RELOAD_FLAG)) return
    sessionStorage.setItem(RELOAD_FLAG, '1')
  } catch {
    return
  }
  window.location.reload()
}
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()
  reloadOnce()
})

export default boot().then(
  (app) => {
    try { sessionStorage.removeItem(RELOAD_FLAG) } catch {}
    return app
  },
  (err) => {
    console.error(err)
    reloadOnce()
  },
)

