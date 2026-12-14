import WarpText from '../ui/WarpText'
import ScrollVelocity from '../ui/ScrollVelocity'

const Herosection = () => {
  return (
    <>
      <div className='md:px-20 px-5 md:py-5 mt-30 hero-section'>
        {/* <div className='md:pt-20 pt-20 md:pb-5 pb-5 flex justify-center items-end'>
          <h2 className='md:text-7xl font-normal text-5xl max-w-4xl mx-auto'>
            Digital brands <span className='text-cookie text-(--yellow) font-normal'>Designed </span>to
            <span className='text-cookie text-(--yellow) font-normal'> connect</span> built for<span className='text-(--pink) '> — </span> Results
          </h2>
        </div>
         */}
        <WarpText
          text='Elevate'
          warpStrength={0.1}
          warpScale={2.8}
          speed={0.7}
          lens='bulge'
          pointerInfluence={0.42}
          pointerStrength={0.56}
          refraction={0.03}
          chromatic={0.8}
          idleDrift={0.45}
          ripple
          clickRipple
          intro
          fontSize={256}
          fontWeight={700}
          style={{ height: '250px' }}
          fontFamily='Georgia, serif'
          letterSpacing='-0.02em'
          lineHeight={0.9}
        />
        <div className='flex justify-center items-end max-w-1/3 mx-auto text-center'>
          <p className=' text-base text-white/50'>
            We are a distinguished branding company, as we are committed to
            cultivating
          </p>
        </div>
      </div>
      <div className='pt-20'>
        <ScrollVelocity
          texts={['Automobiles Agriculture Textile Industry Engineering FMCG', 'Industry Engineering FMCG Automobiles Agriculture Textile']}
          velocity={100}
          skewWithVelocity={10}
          scaleWithVelocity={0}
          draggable
          fontSize={70}
          fontWeight={500}
          className='custom-scroll-text'
          numCopies={6}
          damping={50}
          stiffness={400}
          separator=''
          fadeEdges={false}
          outlineAlternate={false}
          gap={0}
          pauseOnHover={false}
        />
      </div>
    </>
  )
}

export default Herosection
