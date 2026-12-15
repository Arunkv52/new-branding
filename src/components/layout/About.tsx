import AbtVideo from '../../assets/abt-video.mp4'

const About = () => {
  interface ConsultingInterface {
    step: any
    title: string
  }

  const consulting: ConsultingInterface[] = [
    {
      step: '01',
      title: 'Discovery and Research'
    },
    { step: '02', title: 'Brand Strategy Development' },
    { step: '03', title: 'Visual Identity Creation' },
    { step: '04', title: 'Messaging and Communication' },
    { step: '05', title: 'Implementation and Launch' },
    { step: '06', title: 'Monitoring and Ongoing Support' }
  ]

  return (
    <>
      <div className='md:px-20 px-5 md:py-20 py-20'>
        <div className='md:grid md:grid-cols-2 grid grid-cols-1'>
          <div>
            <h3 className='text-5xl'>
              Partner with us <br /> <span className='text-cookie'>Your </span>
              way
            </h3>
            <p className='py-5 max-w-lg text-white/70'>
              We are a distinguished branding company, as we are committed to
              cultivating the trailblazers of tomorrow through our meticulous
              process and unwavering dedication to excellence
            </p>
            <div className='md:my-20'>
              {consulting.map(item => (
                <>
                  <p className='text-2xl py-3'>
                    <span className='text-white/70'>{item.step}</span>{' '}
                    {item.title}
                  </p>
                </>
              ))}
            </div>
          </div>
          <div className='md:py-0 py-10'>
            <video src={AbtVideo} loop autoPlay className='top-30 sticky'></video>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
