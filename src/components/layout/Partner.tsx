import Logo1 from '../../assets/client-logo/google-1.svg'
import GoogleLogo from '../../assets/client-logo/google-logo.png'

const Partner = () => {
  return (
    <>
      <div className='md:px-20 px-5 md:pt-40 pt-30 text-center'>
        
        <p className='mx-auto max-w-2xl py-8 text-white/50'>
          The fastest-growing companies use Cal.com for scheduling
        </p>
       
        <div className='md:mx-auto md:max-w-3xl md:flex flex md:justify-start justify-evenly md:items-center items-center md:gap-10 gap-7 md:flex-wrap flex-wrap'>
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />
          <img src={GoogleLogo} alt='' className='md:w-30 w-25' />          
        </div>
      </div>

      <div>
        <img src={Logo1} alt='' />
      </div>
    </>
  )
}

export default Partner
