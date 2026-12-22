import Avatar from './avatar'
import DateFormatter from './date-formatter'
import CoverImage from './cover-image'
import Link from 'next/link'
import type Author from '../interfaces/author'

type Props = {
  title: string
  coverImage: string
  date: string
  excerpt: string
  author: any
  slug: string
  basePath: string
}

const PostPreview = ({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  basePath,
}: Props) => {
  return (
    <div>
      {coverImage && (
        <div className="mb-5">
          <CoverImage slug={slug} title={title} src={coverImage} />
        </div>
      )}
      <h3 className="preview-title text-2xl md:text-3xl">
        <Link as={`${basePath}/${slug}`} href={`${basePath}/[slug]`}>
          <span className="hover:underline">{title}</span>
        </Link>
      </h3>
      <div className="mb-3">
        <DateFormatter dateString={date} />
      </div>
      <p className="excerpt">{excerpt}</p>
    </div>
  )
}

export default PostPreview
