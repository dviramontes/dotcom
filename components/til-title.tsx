import { ReactNode } from 'react'

type Props = {
  children?: ReactNode
}

const TILTitle = ({ children }: Props) => {
  return (
    <h1 className="page-title">
      <span className="section-label block font-mono">Today I Learned</span>
      {children}
    </h1>
  )
}

export default TILTitle
