import DateFormatter from './date-formatter'
import CoverImage from './cover-image'
import Link from 'next/link'

type Props = {
  title: string
  coverImage: string
  date: string
  excerpt: string
  slug: string
  basePath: string
}

const PostPreview = ({
  title,
  coverImage,
  date,
  excerpt,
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
