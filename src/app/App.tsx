import type { ComponentProps } from 'react'
import { city, github, jobTitle, linkedin, resume, university } from './profile'
import styles from './App.module.css'

function Link(props: ComponentProps<'a'>) {
  return <a target='_blank' rel='noopener noreferrer' {...props} />
}

export function App() {
  return (
    <article className={styles.app}>
      <h1>
        Hey, I’m Navinn. <span data-nosnippet=''>(/nɜvɪn/)</span>
      </h1>
      <p>
        I'm a {jobTitle} based in <span>{city}</span>, originally from Toronto. I currently work at{' '}
        <Link href='https://stripe.com'>Stripe</Link>, and previously at{' '}
        <Link href='https://www.meta.com'>Meta</Link>.
      </p>
      <p>
        I graduated from the <Link href='https://www.utoronto.ca/'>{university}</Link>
        {' in 2024 with a degree in Computer Science.'}
      </p>
      <nav aria-label='Primary'>
        <Link href={resume}>Resume</Link>
        <Link href={github}>GitHub</Link>
        <Link href={linkedin}>LinkedIn</Link>
      </nav>
      <div className={styles.secondary} data-nosnippet=''>
        <Link href='mailto:me@navn.me'>Email</Link>
        <Link href='/notes/'>Course Notes</Link>
      </div>
    </article>
  )
}
