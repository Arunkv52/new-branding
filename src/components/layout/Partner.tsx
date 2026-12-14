import Logo1 from '../../assets/client-logo/google-1.svg'
import GoogleLogo from '../../assets/client-logo/google-logo.png'

const Partner = () => {
  return (
    <>
      <div className='md:px-20 px-5 md:pt-40 py-5 text-center'>
        
        <p className='mx-auto max-w-2xl py-8 text-white/50'>
          The fastest-growing companies use Cal.com for scheduling
        </p>
       
        <div className='mx-auto max-w-3xl flex justify-start items-center gap-10 flex-wrap'>
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />
          <img src={GoogleLogo} alt='' className='w-[120px]' />          
        </div>
      </div>

      <div>
        <img src={Logo1} alt='' />
      </div>
    </>
  )
}

export default Partner
