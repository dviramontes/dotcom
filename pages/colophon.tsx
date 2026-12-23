import Head from 'next/head'
import Container from '../components/container'
import Layout from '../components/layout'
import PostTitle from '../components/post-title'
import { CMS_NAME } from '../lib/constants'

export default function Colophon() {
  return (
    <Layout>
      <Head>
        <title>{`Colophon | ${CMS_NAME}`}</title>
      </Head>
      <Container>
        <div className="reading-column space-y-6 pb-24 text-lg leading-relaxed">
          <PostTitle>Colophon</PostTitle>
          <p>
            Each post and Today I Learned entry starts as a Markdown file.
            Next.js builds a page for each file, with remark turning the text
            into HTML and Prism highlighting the code.
          </p>
          <p>
            This site uses{' '}
            <a className="underline" href="https://elanor.earendil.com/fonts/">
              Mallos Serif
            </a>{' '}
            for text and headings and{' '}
            <a className="underline" href="https://servermono.com/">
              Server Mono
            </a>{' '}
            for code. Both fonts are hosted here. Tailwind CSS handles the
            layout and both color themes.
          </p>
          <p>
            The{' '}
            <a className="underline" href="/feed.xml" target="_blank">
              RSS feed
            </a>{' '}
            brings posts and short notes together, newest first.
          </p>
        </div>
      </Container>
    </Layout>
  )
}
