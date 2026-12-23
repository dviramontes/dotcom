import { useRouter } from 'next/router'
import ErrorPage from 'next/error'
import Container from '../../components/container'
import Layout from '../../components/layout'
import EntryArticle from '../../components/entry-article'
import { getEntryBySlug, getAllEntries } from '../../lib/api'
import PostTitle from '../../components/post-title'
import { CMS_NAME } from '../../lib/constants'
import markdownToHtml from '../../lib/markdownToHtml'
import type PostType from '../../interfaces/post'
import type HeadingType from '../../interfaces/heading'

type Props = {
  post: PostType
  headings: HeadingType[]
  preview?: boolean
}

export default function Post({ post, headings, preview }: Props) {
  const router = useRouter()
  const pageTitle = `${post.title} | ${CMS_NAME}`
  if (!router.isFallback && !post?.slug) {
    return <ErrorPage statusCode={404} />
  }
  return (
    <Layout preview={preview}>
      <Container>
        {router.isFallback ? (
          <PostTitle>Loading…</PostTitle>
        ) : (
          <EntryArticle
            title={post.title}
            headTitle={pageTitle}
            description={post.excerpt}
            ogImageUrl={post.ogImage?.url}
            coverImage={post.coverImage}
            date={post.date}
            content={post.content}
            headings={headings}
          />
        )}
      </Container>
    </Layout>
  )
}

type Params = {
  params: {
    slug: string
  }
}

export async function getStaticProps({ params }: Params) {
  const post = getEntryBySlug('posts', params.slug, [
    'title',
    'date',
    'slug',
    'content',
    'excerpt',
    'ogImage',
    'coverImage',
  ])
  const { html: content, headings } = await markdownToHtml(post.content || '', {
    headingAnchors: true,
  })

  return {
    props: {
      post: {
        ...post,
        content,
      },
      headings,
    },
  }
}

export async function getStaticPaths() {
  const posts = getAllEntries('posts', ['slug'])

  return {
    paths: posts.map((post) => {
      return {
        params: {
          slug: post.slug,
        },
      }
    }),
    fallback: false,
  }
}
