import { Html, Head, Main, NextScript } from 'next/document';

const SITE = 'https://aneequzzaman.vercel.app';
const NAME = 'Muhammad Aneeq Uz Zaman';
const DESC =
  'Muhammad Aneeq Uz Zaman is a BS Data Science student at PUCIT Lahore, Python developer and AI & automation builder. Explore his projects, skills, education and experience.';

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: NAME,
  alternateName: ['Aneeq Uz Zaman', 'Aneeq uz Zaman', 'Muhammad Aneeq', 'Aneeq Zaman'],
  url: SITE,
  image: `${SITE}/profile.jpg`,
  jobTitle: 'Data Science Student & Python Developer',
  description: DESC,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'PUCIT (University of the Punjab), Lahore' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  knowsAbout: ['Data Science', 'Python', 'Machine Learning', 'Web Automation', 'Data Scraping', 'React', 'Next.js'],
  sameAs: [
    'https://github.com/Aneeq-uz-Zaman',
    'https://linkedin.com/in/aneeq-uz-zaman',
  ],
};

const siteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${NAME} | Portfolio`,
  url: SITE,
  author: { '@id': `${SITE}/#person` },
};

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <title>{`${NAME} | Data Science Student & Python Developer`}</title>
        <meta name="description" content={DESC} />
        <meta
          name="keywords"
          content="Muhammad Aneeq Uz Zaman, Aneeq Uz Zaman, Aneeq uz Zaman, Data Science, Python, PUCIT, Lahore, Automation, Portfolio"
        />
        <meta name="author" content={NAME} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={SITE} />
        <link rel="icon" type="image/png" href="/favicon.png" />

        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content={`${NAME} | Portfolio`} />
        <meta property="og:title" content={`${NAME} | Data Science Student & Python Developer`} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={SITE} />
        <meta property="og:image" content={`${SITE}/profile.jpg`} />
        <meta property="profile:first_name" content="Muhammad" />
        <meta property="profile:last_name" content="Aneeq Uz Zaman" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={NAME} />
        <meta name="twitter:description" content={DESC} />
        <meta name="twitter:image" content={`${SITE}/profile.jpg`} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />
      </Head>
      <body>
        <Main />
        <noscript>
          <h1>{NAME}</h1>
          <p>{DESC}</p>
          <ul>
            <li><a href="https://github.com/Aneeq-uz-Zaman">GitHub</a></li>
            <li><a href="https://linkedin.com/in/aneeq-uz-zaman">LinkedIn</a></li>
          </ul>
        </noscript>
        <NextScript />
      </body>
    </Html>
  );
}
