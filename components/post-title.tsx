import { ReactNode } from 'react'
import TILTitle from './til-title'

type Props = {
  children?: ReactNode
  isTIL?: boolean
}

const PostTitle = ({ children, isTIL }: Props) => {
  if (isTIL) {
    return <TILTitle>{children}</TILTitle>
  }

  return <h1 className="page-title">{children}</h1>
}

export default PostTitle
