import type { ReactNode } from 'react'
import Logo from '../../assets/logo.png'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { BsTwitterX } from 'react-icons/bs'
import { RiLinkedinBoxFill } from 'react-icons/ri'
import { FiArrowRight } from 'react-icons/fi'

interface SocialItem {
  name: string
  icon: ReactNode
  link: string
}

interface MenuLink {
  name: string
  link: string
}

interface MenuColumn {
  title: string
  links: MenuLink[]
}

interface ContactLine {
  text: string
  link?: string
}

const socials: SocialItem[] = [
  { name: 'Instagram', icon: <FaInstagram />, link: 'https://instagram.com' },
  {
    name: 'LinkedIn',
    icon: <RiLinkedinBoxFill />,
    link: 'https://linkedin.com'
  },
  { name: 'Twitter', icon: <BsTwitterX />, link: 'https://twitter.com' },
  { name: 'WhatsApp', icon: <FaWhatsapp />, link: 'https://wa.me/919278388499' }
]

const menus: MenuColumn[] = [
  {
    title: 'Company',
    links: [
      { name: 'About', link: '/about' },
      { name: 'Work', link: '/work' },
      { name: 'Privacy Policy', link: '/privacy-policy' },
      { name: 'Terms and conditions', link: '/terms' }
    ]
  },
  {
    title: 'Services',
    links: [
      { name: 'Crafted Websites', link: '/services/crafted-websites' },
      { name: 'Website Redesign', link: '/services/website-redesign' },
      { name: 'eCommerce Design', link: '/services/ecommerce-design' },
      { name: 'CMS & Dynamic Sites', link: '/services/cms' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', link: '/blog' },
      { name: 'Templates', link: '/templates' },
      { name: 'Cookies', link: '/cookies' },
      { name: 'FAQs', link: '/faqs' }
    ]
  }
]

const contact: ContactLine[] = [
  { text: 'Email: contact@prismadverto.com', link: 'mailto:contact@prismadverto.com' },
  { text: 'Phone: +91 9278388499', link: 'tel:+919278388499' },
  { text: 'Based in India' },
  { text: 'Serving the US, UK & worldwide' }
]

// Grid cell borders: 2 columns on mobile, 4 columns from lg.
// Right border is removed on the last cell of every row.
const cell =
  'border-b border-r border-white/10 [&:nth-child(2n)]:border-r-0 md:[&:nth-child(2n)]:border-r md:[&:nth-child(4n)]:border-r md:[&:nth-child(n)]:border-l'

const Footer = () => {
  return (
    <footer className='relative overflow-hidden bg-black text-white'>
      {/* Logo zone: the logo is cropped by the footer grid below it */}
      <div className='relative h-45 sm:h-65 lg:h-85'>
        <img
          src={Logo}
          alt=''
          aria-hidden='true'
          className='pointer-events-none absolute left-1/2 top-10 w-[85vw] max-w-130 -translate-x-1/2 select-none'
        />
      </div>

      {/* Footer grid */}
      <div className='relative'>
        {/* Blur layer: sits over the logo and fades out downward */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 top-0 z-10 h-45 bg-white/10 backdrop-blur-2xl sm:h-55 mask-[linear-gradient(to_bottom,black_20%,transparent)]'
        />

        <div className='relative z-20 md:px-20 px-0 border-x border-t border-white/10 bg-black/0'>
          {/* Social row */}
          <ul className='grid grid-cols-2 lg:grid-cols-4'>
            {socials.map(item => (
              <li key={item.name} className={cell}>
                <a
                  href={item.link}
                  target='_blank'
                  rel='noreferrer'
                  className='group flex items-center justify-between gap-3 px-4 py-5 text-sm transition-colors hover:bg-white/5 sm:px-8 sm:text-base'
                >
                  <span className='flex items-center gap-3'>
                    <span className='text-xl'>{item.icon}</span>
                    {item.name}
                  </span>
                  <FiArrowRight className='text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white' />
                </a>
              </li>
            ))}
          </ul>

          {/* Link columns */}
          <div className='grid grid-cols-2 lg:grid-cols-4'>
            {menus.map(col => (
              <nav
                key={col.title}
                aria-label={col.title}
                className={`${cell} px-4 py-8 sm:px-8 lg:py-12`}
              >
                <p className='mb-6 text-sm text-white/50 lg:mb-8'>
                  {col.title}
                </p>
                <ul className='space-y-4 md:space-y-3'>
                  {col.links.map(item => (
                    <li key={item.name}>
                      <a
                        href={item.link}
                        className='text-sm transition-colors hover:text-white/70 md:text-sm'
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className={`${cell} px-4 py-8 sm:px-8 lg:py-12`}>
              <p className='mb-6 text-sm text-white/50 lg:mb-8'>Contact</p>
              <ul className='space-y-4 md:space-y-3'>
                {contact.map(item => (
                  <li
                    key={item.text}
                    className='wrap-break-word text-sm md:text-sm'
                  >
                    {item.link ? (
                      <a
                        href={item.link}
                        className='transition-colors hover:text-white/70'
                      >
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className='relative z-20 border-t border-white/10 py-8 text-left text-sm text-white/50 md:px-20 px-5'>
          © {new Date().getFullYear()} Prism Adverto. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
