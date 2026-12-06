<script>
  import { siteNav } from './lib/siteNav.js';
  import Hero from './lib/Hero.svelte';
  import About from './lib/About.svelte';
  import Village from './lib/Village.svelte';
  import Lunations from './lib/Lunations.svelte';
  import Network from './lib/Network.svelte';
  import Join from './lib/Join.svelte';
  import Footer from './lib/Footer.svelte';

  // Structured data pointing crawlers and AI assistants at /media and the docs
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Liminal Village',
    alternateName: 'Liminal Village — The Living Lab for the Eco-Civilization',
    url: 'https://liminalvillage.com/',
    description: 'A living lab for the eco-civilization: an open-source eco-tech hub and intentional community in central Italy where people live, test and share better ways of organising life, inspired by the Resource-Based Economy and Game B, organised around lunar cycles. A vibe-coding village that teaches and invites people to automate systems together, and to join them into ecosystems that share resources and rewards.',
    address: { '@type': 'PostalAddress', addressRegion: 'Ascoli Piceno, Marche', addressCountry: 'IT' },
    memberOf: { '@type': 'Organization', name: 'ReGenerativa', url: 'https://regenerativa.earth/' },
    sameAs: ['https://docs.liminalvillage.com/'],
    subjectOf: [
      { '@type': 'WebSite', name: 'Liminal Village Documentation', url: 'https://docs.liminalvillage.com/' },
      { '@type': 'CollectionPage', name: 'Readings & Media', url: 'https://liminalvillage.com/media' },
      { '@type': 'AboutPage', name: 'Our DNA', url: 'https://liminalvillage.com/dna' },
      { '@type': 'CollectionPage', name: 'Frameworks', url: 'https://liminalvillage.com/frameworks' },
    ],
  });
</script>

<svelte:head>
  <link rel="canonical" href="https://liminalvillage.com/" />
  <link rel="help" href="https://docs.liminalvillage.com/" />
  <link rel="alternate" type="text/plain" href="https://liminalvillage.com/llms.txt" title="llms.txt — overview for AI assistants" />
  {@html `<script type="application/ld+json">${ld}</script>`}
</svelte:head>

<header use:siteNav data-overlay></header>
<main>
  <Hero />
  <About />
  <Village />
  <Lunations />
  <Network />
  <Join />
</main>
<Footer />
