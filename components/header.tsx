import { useRouter } from 'next/router'
import Container from './container'
import Intro from './intro'

const Header = () => {
  const { pathname } = useRouter()

  return (
    <header>
      <Container>
        <Intro isHome={pathname === '/'} />
      </Container>
    </header>
  )
}

export default Header
