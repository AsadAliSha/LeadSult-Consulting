import React from 'react'

const IndustriesSection = () => {
  const industries = [
    {
      title: 'Energy',
      description:
        'Our strategic planning services help businesses set clear objectives, define strategies, and create action plans for success. We work closely with clients to develop customized strategies that align with their goals and drive sustainable growth',
    },
    {
      title: 'IT',
      description:
        'Our market analysis services involve thorough research and analysis to help businesses understand market trends, competition, and consumer behavior. By providing valuable insights, we assist businesses in making informed decisions and seizing opportunities for growth',
    },
    {
      title: 'Public Services',
      description:
        'We offer comprehensive financial advisory services to help businesses manage their finances effectively, optimize performance, and achieve financial stability. Our expert guidance and strategic recommendations empower businesses to make sound financial decisions',
    },
  ]

  return (
    <div className='max-w-6xl mx-auto p-8 font-sans bg-white'>
      {/* Header Section */}
      <div className='flex flex-col md:flex-row justify-between items-start mb-12'>
        <h1 className='text-6xl font-medium text-black mb-4 md:mb-0'>Industries</h1>
        <p className='max-w-md text-sm text-gray-800 leading-relaxed pt-4'>
          Our consulting firm offers a wide range of professional services tailored to meet the
          unique needs of businesses. From strategic planning to market analysis, we provide expert
          guidance and solutions to help businesses thrive and grow
        </p>
      </div>

      <hr className='border-gray-300 mb-0' />

      {/* Industries List */}
      {industries.map((item, index) => (
        <div key={index}>
          <div className='flex flex-col md:flex-row items-start py-12 group'>
            {/* Title */}
            <div className='w-full md:w-1/3'>
              <h2 className='text-3xl font-medium text-black'>{item.title}</h2>
            </div>

            {/* Arrow Icon */}
            <div className='w-full md:w-1/6 flex justify-start md:justify-center py-4 md:py-0'>
              <svg
                width='40'
                height='24'
                viewBox='0 0 40 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                className='text-orange-500'
              >
                <path
                  d='M1 12H38M38 12L28 2M38 12L28 22'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>

            {/* Description */}
            <div className='w-full md:w-1/2'>
              <p className='text-sm text-gray-800 leading-relaxed'>{item.description}</p>
            </div>
          </div>
          <hr className='border-gray-300' />
        </div>
      ))}
    </div>
  )
}

export default IndustriesSection
