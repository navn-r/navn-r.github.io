import type { ComponentProps } from 'react'
import styles from './Home.module.css'

function Link(props: ComponentProps<'a'>) {
  return <a target='_blank' rel='noopener noreferrer nofollow' {...props} />
}

export function Home() {
  return (
    <article className={styles.home}>
      <p>Hey, I’m Navinn. (/nɜvɪn/)</p>
      <p>
        I'm a Software Engineer based in New York City, originally from Toronto. I currently work at{' '}
        <Link href='https://stripe.com'>Stripe</Link>, and previously at{' '}
        <Link href='https://www.meta.com'>Meta</Link>.
      </p>
      <p>
        I graduated from the <Link href='https://www.utoronto.ca/'>University of Toronto</Link>
        {' in 2024 with a degree in Computer Science.'}
      </p>
      <nav aria-label='Links'>
        <Link href='/resume'>Resume</Link>
        <Link href='https://github.com/navn-r'>GitHub</Link>
        <Link href='https://linkedin.com/in/navn-r'>LinkedIn</Link>
        <Link href='mailto:me@navn.me'>Email</Link>
        <Link href='/notes'>Course Notes</Link>
      </nav>
    </article>
  )
}
