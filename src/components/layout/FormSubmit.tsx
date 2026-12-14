import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'


type ContactFormData = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}



const inputClassName =
  'w-full border-b border-slate-300 bg-transparent px-0 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#08285f]'

const FormSubmit = () => {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>()

  const onSubmit: SubmitHandler<ContactFormData> = async data => {
    // Connect your API or email service here to send the form data.
    console.log('Contact form data:', data)

    setSubmitted(true)
    reset()
  }

  return (
    <>
      <div className='mt-5'>
        {/* Contact form */}
        <section aria-labelledby='contact-form-title'>
         

          {submitted && (
            <p
              role='status'
              className='mb-6 rounded-md bg-green-50 px-4 py-3 text-sm text-green-800'
            >
              Thanks for reaching out. Your form was submitted.
            </p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className='grid grid-cols-1 gap-x-8 sm:grid-cols-2'>
              <div className='mb-6'>
                <label
                  htmlFor='name'
                  className='text-sm font-semibold text-slate-700'
                >
                  Full name *
                </label>
                <input
                  id='name'
                  type='text'
                  placeholder='Your name'
                  autoComplete='name'
                  aria-invalid={Boolean(errors.name)}
                  className={inputClassName}
                  {...register('name', {
                    required: 'Please enter your name.'
                  })}
                />
                {errors.name && (
                  <p className='mt-1 text-sm text-red-600'>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className='mb-6'>
                <label
                  htmlFor='email'
                  className='text-sm font-semibold text-slate-700'
                >
                  Work email *
                </label>
                <input
                  id='email'
                  type='email'
                  placeholder='you@example.com'
                  autoComplete='email'
                  aria-invalid={Boolean(errors.email)}
                  className={inputClassName}
                  {...register('email', {
                    required: 'Please enter your email address.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address.'
                    }
                  })}
                />
                {errors.email && (
                  <p className='mt-1 text-sm text-red-600'>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className='mb-6'>
                <label
                  htmlFor='phone'
                  className='text-sm font-semibold text-slate-700'
                >
                  Phone number *
                </label>
                <input
                  id='phone'
                  type='tel'
                  placeholder='Your phone number'
                  autoComplete='tel'
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClassName}
                  {...register('phone', {
                    required: 'Please enter your phone number.',
                    minLength: {
                      value: 7,
                      message: 'Enter a valid phone number.'
                    }
                  })}
                />
                {errors.phone && (
                  <p className='mt-1 text-sm text-red-600'>
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className='mb-6'>
                <label
                  htmlFor='company'
                  className='text-sm font-semibold text-slate-700'
                >
                  Company
                </label>
                <input
                  id='company'
                  type='text'
                  placeholder='Company name'
                  autoComplete='organization'
                  className={inputClassName}
                  {...register('company')}
                />
              </div>
            </div>

            <div className='mb-6'>
              <label
                htmlFor='service'
                className='text-sm font-semibold text-slate-700'
              >
                What do you need help with? *
              </label>
              <select
                id='service'
                aria-invalid={Boolean(errors.service)}
                className={`${inputClassName} cursor-pointer`}
                defaultValue=''
                {...register('service', {
                  required: 'Please choose a service.'
                })}
              >
                <option value='' disabled>
                  Select a service
                </option>
                <option value='afflineadvertising'>Offline Advertising</option>
                <option value='digitalexperience'>Digital Experience</option>
                <option value='brandconsulting'>Brand Consulting</option>
                <option value='other'>Something else</option>
              </select>
              {errors.service && (
                <p className='mt-1 text-sm text-red-600'>
                  {errors.service.message}
                </p>
              )}
            </div>

            <div className='mb-8'>
              <label
                htmlFor='message'
                className='text-sm font-semibold text-slate-700'
              >
                Tell us about your project *
              </label>
              <textarea
                id='message'
                rows={4}
                placeholder='A few details about your problem or project...'
                aria-invalid={Boolean(errors.message)}
                className={`${inputClassName} resize-y`}
                {...register('message', {
                  required: 'Please add a short message.',
                  minLength: {
                    value: 10,
                    message: 'Please enter at least 10 characters.'
                  }
                })}
              />
              {errors.message && (
                <p className='mt-1 text-sm text-red-600'>
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type='submit'
              disabled={isSubmitting}
              className='rounded-full bg-[#08285f] px-7 py-3 font-semibold text-white transition hover:bg-[#0b1d3a] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer'
            >
              {isSubmitting ? 'Sending...' : 'Send your enquiry'}
            </button>
          </form>
        </section>
      </div>
    </>
  )
}

export default FormSubmit
