import Head from 'next/head'
import type { ReactNode } from 'react'
import { SITE_URL } from '../lib/constants'
import type HeadingType from '../interfaces/heading'
import markdownStyles from './markdown-styles.module.css'
import PostBody from './post-body'
import PostHeader from './post-header'
import TableOfContents from './table-of-contents'
import Webring from './webring'

type Props = {
  content: string
  coverImage: string
  date: string
  description?: string
  headTitle: string
  headings?: HeadingType[]
  isTIL?: boolean
  ogImageUrl?: string
  title: string
  children?: ReactNode
}

const EntryArticle = ({
  children,
  content,
  coverImage,
  date,
  description,
  headTitle,
  headings = [],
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
      isTIL={isTIL}
    />
    <TableOfContents headings={headings} />
    <PostBody content={content} />
    {children}
    <hr className={markdownStyles.divider} />
    <Webring />
  </article>
)

export default EntryArticle
