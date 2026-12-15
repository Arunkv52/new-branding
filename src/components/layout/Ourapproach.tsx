import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Variants } from 'framer-motion'

import Img1 from '../../assets/approach/case-bridge-health-bg.webp'
import Img2 from '../../assets/approach/case-dv-bg.webp'
import Video1 from '../../assets/approach/case-alva-bg.av1.mp4'
import Video2 from '../../assets/approach/case-liveops-bg.av1.mp4'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ---------- Variants ---------- */
const headerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

const mediaReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: (delay: number) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.1, ease, delay },
  }),
}

const textReveal: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: delay + 0.25 },
  }),
}

/* ---------- Card data ---------- */
type CardItem = {
  type: 'image' | 'video'
  src: string
  textFirst?: boolean
  delay?: number
}

type GridItem = CardItem | null

const items: GridItem[] = [
  { type: 'image', src: Img1, delay: 0 },
  { type: 'video', src: Video1, textFirst: true, delay: 0.15 },
  { type: 'image', src: Img2, delay: 0.3 },
  null,
  { type: 'video', src: Video2, delay: 0.15 },
  { type: 'image', src: Img2, delay: 0.3 },
]

/* ---------- Single card ---------- */
const ApproachCard = ({ type, src, textFirst, delay = 0 }: CardItem) => {
  const cardRef = useRef<HTMLDivElement>(null)

  // Parallax based on the whole card's position in the viewport
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1.12, 1.2])

  const media = (
    <motion.div
      className='overflow-hidden'
      variants={mediaReveal}
      custom={delay}
    >
      {type === 'image' ? (
        <motion.img
          src={src}
          alt=''
          className='w-full block'
          style={{ y, scale }}
        />
      ) : (
        <motion.video
          src={src}
          muted
          autoPlay
          loop
          playsInline
          className='w-full block'
          style={{ y, scale }}
        />
      )}
    </motion.div>
  )

  const text = (
    <motion.div className='p-8' variants={textReveal} custom={delay}>
      <h6 className='text-2xl font-normal py-2'>Brand Strategy</h6>
      <p className='text-white/70 text-sm'>
        Crafting brand magic we decode your business intricacies, market
        dynamics, and consumer behaviors.
      </p>
    </motion.div>
  )

  return (
    // Outer wrapper is never clipped, so it reliably triggers whileInView
    <motion.div
      ref={cardRef}
      initial='hidden'
      whileInView='show'
      viewport={{ once: false, amount: 0.15 }}
    >
      {textFirst ? (
        <>
          {text}
          {media}
        </>
      ) : (
        <>
          {media}
          {text}
        </>
      )}
    </motion.div>
  )
}

/* ---------- Section ---------- */
const Ourapproach = () => {
  return (
    <>
      <motion.div
        className='grid md:grid-cols-2 grid-cols-1 gap-y-4 md:px-20 px-5  md:pt-30 mt-20 md:pb-10 pb-10'
        variants={headerContainer}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <motion.h3 variants={fadeUp} className='text-5xl'>
            Our <span className='text-cookie'>Approach </span> way
          </motion.h3>
          <motion.p variants={fadeUp} className='py-5 max-w-96 text-white/70'>
            We are a distinguished branding company, as we are committed to
            cultivating the trailblazers.
          </motion.p>
        </div>
        <div>
          <motion.p variants={fadeUp} className='pb-0'>
            Prism Adverto is a Brand Consulting comapany in Tamilnadu, where we
            craft experiences that resonate, captivate, and etch lasting
            impressions & go beyond the conventional realm of branding.  Our brand consulting process is like crafting a masterpiece. We take
            your vision and aspirations and turn them into a compelling brand
            narrative. Our journey starts with an in-depth exploration of your
            brand's core values, objectives, and unique selling propositions.
          </motion.p>
        
        </div>
      </motion.div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5 items-end'>
        {items.map((item, i) =>
          item ? (
            <ApproachCard key={i} {...item} />
          ) : (
            <div key={i} className='hidden md:block' />
          )
        )}
      </div>
    </>
  )
}

export default Ourapproach