import Layout from '../components/layout'
import Container from '../components/container'
import PostTitle from '../components/post-title'
import Webring from '../components/webring'
import HCard from '../components/h-card'

function About(): JSX.Element {
  return (
    <Layout preview={false}>
      <Container>
        <article className="mb-32">
          <div className="reading-column">
            <PostTitle>About</PostTitle>
            <p className="text-2xl font-semibold">👋🏽 ¡Hola!</p>
            <br />
            <p>
              My name is David Viramontes, I&apos;m originally from México
              Mágico ✨ and I now live in beautiful Queens, NY 💐. I&apos;m a
              software developer with experience across various web
              technologies, most notably TypeScript, React, Node.js, Golang,
              Elixir, Clojure, Rust and Kotlin. Feel free to reach out about
              work opportunities and open source projects via the email below.
            </p>
            <h2
              id="why-a-horse"
              className="mb-3 mt-8 scroll-mt-8 text-2xl font-bold"
            >
              Why a horse?
            </h2>
            <p>
              I once helped put{' '}
              <a
                className="underline underline-offset-4"
                href="https://www.vice.com/en/article/youll-never-look-at-a-404-error-page-again-the-same-after-this/"
              >
                a 3D horse on Vice’s 404 page
              </a>
              . The little pixel horse next to my name is a nod to that project.
            </p>
            <HCard />
            <br />
            <p>Thanks for checking out my blog!</p>
          </div>
          <Webring />
        </article>
      </Container>
    </Layout>
  )
}

export default About
