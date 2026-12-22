import Header from './header'
import Footer from './footer'
import Meta from './meta'
import TopMenu from './top-menu'

type Props = {
  preview?: boolean
  children: React.ReactNode
}

const Layout = ({ preview, children }: Props) => {
  return (
    <>
      <Meta />
      <div className="min-h-screen bg-stone-200 text-stone-950 transition-colors duration-300 dark:bg-[#0f1115] dark:text-stone-100">
        <TopMenu />
        <Header />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  )
}

export default Layout
