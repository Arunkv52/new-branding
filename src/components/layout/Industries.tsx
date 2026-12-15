import { useRef} from 'react'
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion'
import Image from '../../assets/image-5.webp'
import Image1 from '../../assets/industry/automobiles.png'

/* ============================================================================
 * 1. EDIT YOUR CONTENT HERE
 * ========================================================================== */

// Big headline: one string per line
const TITLE = ['We Serve', 'Industries']

// Short text at the top of the sticky panel
const OVERVIEW =
  'Lumen Homes is a lighting brand. We designed a website that shows every fixture in the room it was made for.'

// Table rows in the sticky panel. Add `href` to make the value a link.
const DETAILS = [
  { label: 'Year', value: '2026' },
  { label: 'Deliverables', value: 'Website design' },
  { label: 'Agency', value: 'Prism Adverto', href: 'https://prismadverto.com' },
  { label: 'Recognition', value: 'Featured (x1), Site of the day (x1)' },
  { label: 'Link', value: 'Visit site', href: 'https://example.com' }
]

// Images in the scrolling left column. Leave `src` empty to show an orange block.
const IMAGES = [
  { src: Image, alt: 'Homepage on a laptop' },
  { src: Image1, alt: 'Product page close-up' },
  { src: Image, alt: 'Mobile screens' },
  { src: Image1, alt: 'Checkout flow' }
]

/* ============================================================================
 * 2. COLORS
 *    Text/lines: #cfe39a (pale green)    Background: #0b0b0b (near black)
 *    To change a color, find and replace the hex code in this file.
 * ========================================================================== */

const TEXT = 'text-[#fff]'
const LINE = 'border-[#cfe39a]/25' // thin divider lines

/* ============================================================================
 * 3. SMALL COMPONENTS
 * ========================================================================== */

/** Big headline. Each line slides up once when the page loads. */
function Title () {
  return (
    <h1 className={`text-white md:px-20 px-5 pt-16 md:text-5xl text-5xl leading-[0.86]`}>
      {TITLE.map((line, i) => (
        <span key={line} className='block overflow-hidden pb-[0.04em]'>
          <motion.span
            className='block'
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
              delay: i * 0.08
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  )
}

/** One image. The picture drifts slightly while you scroll (parallax). */
function ParallaxImage ({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ['start end', 'end start'] // from entering the screen to leaving it
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])

  return (
    <div
      ref={frame}
      className='relative aspect-[16/10] w-full overflow-hidden bg-[#161616]'
    >
      <motion.div
        className='absolute inset-x-0 -top-[8%] h-[116%]'
        style={reduceMotion ? undefined : { y }}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            loading='lazy'
            className='h-full w-full object-cover'
          />
        ) : (
          <div
            role='img'
            aria-label={alt}
            className='h-full w-full bg-[radial-gradient(120%_90%_at_50%_0%,#e8601f_0%,#b8420f_55%,#5a1f08_100%)]'
          />
        )}
      </motion.div>
    </div>
  )
}

/** Live clock, updates every second. */

/* ============================================================================
 * 4. THE PAGE
 * ========================================================================== */

export default function Industries () {
  // We track scrolling over the image column only.
  // 0 = the images reach the top of the screen, 1 = the last image ends.
  const imagesColumn = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: imagesColumn,
    offset: ['start start', 'end end']
  })

  const percentText = useTransform(
    scrollYProgress,
    v => `${Math.round(v * 100)}%`
  )
  const percentPosition = useTransform(scrollYProgress, v => `${v * 100}%`)

  return (
    // reducedMotion="user": animations are skipped for people who turn motion off
    <MotionConfig reducedMotion='user'>
      <div className={`relative min-h-screen bg-[#0b0b0b] ${TEXT}`}>
        <Title />

        {/* Two columns: images (left) and the sticky panel (right) */}
        <div className='mt-6 grid gap-x-[22px] md:px-20 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(340px,32%)]'>
          {/* LEFT: scrolls normally */}
          <div ref={imagesColumn} className='flex flex-col gap-[22px] pb-24'>
            {IMAGES.map(image => (
              <ParallaxImage key={image.alt} src={image.src} alt={image.alt} />
            ))}
          </div>

          {/* RIGHT: stays pinned while the left column scrolls.
              On mobile it is a normal block shown above the images. */}
          <aside className='order-first mb-8 lg:order-none lg:sticky lg:top-0 lg:mb-0 lg:flex lg:h-screen lg:flex-col lg:self-start'>
            {/* Overview */}
            <div className={`border-t ${LINE} pt-4 text-white`}>
              <p className='md:text-[11px] text-2xl uppercase leading-none'>Overview</p>
              <p className={`mt-4 max-w-[26ch] md:text-3xl text-xl leading-[1.02]`}>
                {OVERVIEW}
              </p>
            </div>

            {/* Details table */}
            <div className='mt-8 lg:mt-24'>
              {DETAILS.map((row, index) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-[2.25rem_1fr_1fr] items-center gap-x-2 border-t ${LINE} py-2 text-xl leading-tight`}
                >
                  <span className='text-[11px] font-normal tracking-normal'>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{row.label}</span>
                  {row.href ? (
                    <a
                      href={row.href}
                      target='_blank'
                      rel='noreferrer'
                      className='flex justify-between hover:opacity-70 focus-visible:underline'
                    >
                      {row.value}
                      <span aria-hidden='true'>↗</span>
                    </a>
                  ) : (
                    <span>{row.value}</span>
                  )}
                </div>
              ))}
              <div className={`border-t ${LINE}`} />
            </div>

            {/* Scroll progress (desktop only) */}
            <div
              className='mt-auto hidden pb-6 pr-24 lg:block'
              aria-hidden='true'
            >
              <div className='relative h-5'>
                <motion.span
                  style={{ left: percentPosition }}
                  className='text-white absolute bottom-0 -translate-x-full pr-1 text-sm font-bold tabular-nums leading-none'
                >
                  {percentText}
                </motion.span>
              </div>
              <div className='relative mt-2 h-px bg-[#cfe39a]/25'>
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className='absolute inset-0 origin-left bg-[#cfe39a]'
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </MotionConfig>
  )
}
