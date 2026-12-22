import Head from 'next/head'
import type { ReactNode } from 'react'
import type Author from '../interfaces/author'
import { SITE_URL } from '../lib/constants'
import markdownStyles from './markdown-styles.module.css'
import PostBody from './post-body'
import PostHeader from './post-header'
import Webring from './webring'

type Props = {
  author: Author
  content: string
  coverImage: string
  date: string
  description?: string
  headTitle: string
  isTIL?: boolean
  ogImageUrl?: string
  title: string
  children?: ReactNode
}

const EntryArticle = ({
  author,
  children,
  content,
  coverImage,
  date,
  description,
  headTitle,
  isTIL,
  ogImageUrl,
  title,
}: Props) => (
  <article className="mb-32">
    <Head>
      <title>{headTitle}</title>
      <meta property="og:type" content="article" />
      <meta property="og:title" content={title} />
      <meta property="article:published_time" content={date} />
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
      {(ogImageUrl || coverImage) && (
        <meta
          key="og:image"
          property="og:image"
          content={new URL(ogImageUrl || coverImage, SITE_URL).href}
        />
      )}
    </Head>
    <PostHeader
      title={title}
      coverImage={coverImage}
      date={date}
      author={author}
      isTIL={isTIL}
    />
    <PostBody content={content} />
    {children}
    <hr className={markdownStyles.divider} />
    <Webring />
  </article>
)

export default EntryArticle
