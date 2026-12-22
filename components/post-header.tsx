import DateFormatter from './date-formatter'
import CoverImage from './cover-image'
import PostTitle from './post-title'

type Props = {
  title: string
  coverImage: string
  date: string
  isTIL?: boolean
}

const PostHeader = ({ title, coverImage, date, isTIL }: Props) => {
  return (
    <header className="mb-8 md:mb-12">
      <div className="reading-column -mt-6 border-t border-stone-400/60 pt-6 dark:border-stone-600">
        <PostTitle isTIL={isTIL}>{title}</PostTitle>
        <DateFormatter dateString={date} />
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
