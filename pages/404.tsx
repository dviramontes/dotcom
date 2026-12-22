import Head from 'next/head'
import Link from 'next/link'
import Container from '../components/container'
import Layout from '../components/layout'
import { CMS_NAME } from '../lib/constants'

export default function NotFound() {
  return (
    <Layout>
      <Head>
        <title>{`Page not found | ${CMS_NAME}`}</title>
      </Head>
      <Container>
        <section className="reading-column">
          <p className="mb-4 text-emerald-800 dark:text-emerald-300">
            $ cat 404.md
          </p>
          <h1 className="page-title">Page not found</h1>
          <p className="mb-10">This link may be out of date.</p>
          <nav className="flex flex-wrap gap-6 underline underline-offset-4">
            <Link href="/">~/ Blog</Link>
            <Link href="/til">Today I Learned</Link>
            <Link href="/tools">Tools</Link>
          </nav>
        </section>
      </Container>
    </Layout>
  )
}
