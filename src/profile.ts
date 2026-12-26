const url = 'https://navn.me/'
export const name = 'Navinn Ravindaran'
export const jobTitle = 'Software Engineer'
export const city = 'New York City'
export const university = 'University of Toronto'
export const resume = '/resume/'
export const github = 'https://github.com/navn-r'
export const linkedin = 'https://linkedin.com/in/navn-r'

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'navn.me', url },
    {
      '@type': 'ProfilePage',
      url,
      significantLink: [new URL(resume, url).href, github, linkedin],
      mainEntity: {
        '@type': 'Person',
        name,
        jobTitle,
        workLocation: { '@type': 'City', name: city },
        alumniOf: { '@type': 'CollegeOrUniversity', name: university },
        sameAs: [github, linkedin],
      },
    },
  ],
}
