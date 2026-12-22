import Avatar from './avatar'
import DateFormatter from './date-formatter'
import CoverImage from './cover-image'
import PostTitle from './post-title'
import type Author from '../interfaces/author'

type Props = {
  title: string
  coverImage: string
  date: string
  author: Author
  isTIL?: boolean
}

const PostHeader = ({ title, coverImage, date, author, isTIL }: Props) => {
  return (
    <header className="mb-8 md:mb-12">
      <div className="reading-column -mt-6 border-t border-stone-400/60 pt-6 dark:border-stone-600">
        <PostTitle isTIL={isTIL}>{title}</PostTitle>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Avatar name={author.name} picture={author.picture} />
          <DateFormatter dateString={date} />
        </div>
      </div>
      {coverImage && (
        <div className="mt-8">
          <CoverImage title={title} src={coverImage} />
        </div>
      )}
    </header>
  )
}

export default PostHeader
