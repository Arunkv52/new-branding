
import { useEffect, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import Logo from '../../assets/logo-colored.png'
import { Link, NavLink } from 'react-router'

interface NavItem {
  name: string
  link: string
}

const navItems: NavItem[] = [
  { name: 'Home', link: '/' },
  { name: 'About', link: '/about' },
  { name: 'Approach', link: '/work' },
  { name: 'Process', link: '/services' },
  { name: 'Industries', link: '/blog' }
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors duration-300 ${
    isActive
      ? 'font-semibold text-white'
      : 'text-white/60 hover:text-white'
  }`

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header className='fixed top-0 left-0 z-50 w-full px-0 md:px-3'>

      {/* Navbar Container */}
      <div
        className={`
          mx-auto transition-all duration-500 ease-in-out
          ${
            scrolled
              ? 'mt-3 w-full max-w-7xl bg-[#000000]/50 shadow-xl backdrop-blur-lg'
              : 'mt-0 w-full max-w-full rounded-none bg-transparent'
          }
        `}
      >

        {/* Navbar Content */}
        <div
          className={`
            flex items-center justify-between px-5 md:px-10
            transition-all duration-500
            ${scrolled ? 'h-[68px]' : 'h-[85px]'}
          `}
        >

          {/* Brand */}
          <Link
            to='/'
            className='flex shrink-0 items-center gap-2'
            onClick={() => setOpen(false)}
          >
            <img src={Logo} alt='Prism Adverto' className='h-15 w-auto' />
            {/* <span className='text-lg font-medium tracking-tight text-white md:text-xl'>
              Prism Adverto
            </span> */}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label='Main'
            className='hidden items-center gap-6 text-sm xl:gap-9 xl:text-base lg:flex'
          >
            {navItems.map(item => (
              <NavLink
                key={item.name}
                to={item.link}
                end={item.link === '/'}
                className={linkClass}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className='flex shrink-0 items-center gap-3'>

            {/* Contact Button */}
            <Link
              to='/contact'
              className='hidden  bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:bg-gray-200 sm:inline-block'
            >
              Let's Connect
            </Link>

            {/* Mobile Menu Button */}
            <button
              type='button'
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(prev => !prev)}
              className='rounded-md p-2 text-3xl text-white transition-colors hover:bg-white/10 lg:hidden'
            >
              {open ? <HiX /> : <HiMenuAlt3 />}
            </button>

          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        <div
          className={`
            grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 lg:hidden
            ${
              open
                ? 'grid-rows-[1fr] opacity-100'
                : 'grid-rows-[0fr] opacity-50'
            }
          `}
        >
          <div className='min-h-0 overflow-hidden'>
            <nav
              aria-label='Mobile'
              className='flex flex-col gap-5 border-t border-white/10 px-6 py-6 text-base md:px-10'
            >
              {navItems.map(item => (
                <NavLink
                  key={item.name}
                  to={item.link}
                  end={item.link === '/'}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to='/contact'
                onClick={() => setOpen(false)}
                className='mt-2 w-fit rounded-full bg-white px-6 py-3 text-sm font-medium text-black sm:hidden'
              >
                Let's Connect
              </Link>
            </nav>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Navbar
