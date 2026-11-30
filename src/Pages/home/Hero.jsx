
import React from 'react'
import { useNavigate } from 'react-router-dom'
import homeHero from '../../assets/images/container.png'
import arrow from '../../assets/icons/pointer.png'

export default function Hero({
  bg,
  title,
  desc,
  btn,
  btnContent,
  secondBtn,
  secondBtnContent
}) {
  const navigate = useNavigate()

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 items-center bg-[#F6F3EC] text-[#191919] px-5 sm:px-8 lg:px-[5%] py-10 sm:py-12 lg:py-0 min-h-[auto] lg:min-h-[657px]">

    
      <div className="flex flex-col items-start py-6 sm:py-8 lg:py-12 min-w-0">

        <div className="flex items-center gap-3 sm:gap-4 mb-5">
          <p className="text-[10px] font-inter font-bold tracking-[0.2em] whitespace-nowrap">
            COLLECTION 01
          </p>

          <span className="block w-12 sm:w-16 h-px bg-[#F06432]" />
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-[84px] font-semibold font-heading leading-[0.95] tracking-[-0.05em] mb-6 sm:mb-8 break-words">
          {title}
        </h1>

        <p className="text-sm sm:text-base font-inter text-[#706F69] leading-6 sm:leading-7 max-w-lg mb-7 sm:mb-9">
          {desc}
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">

          {btn && (
            <button
              onClick={() => navigate('/products')}
              className="cursor-pointer bg-[#F06432] font-inter text-white px-5 sm:px-6 py-3.5 sm:py-4 text-[12px] font-semibold hover:bg-[#191919] transition-colors duration-300"
            >
              {btnContent}
              <span className="ml-4 sm:ml-5">→</span>
            </button>
          )}

          {secondBtn && (
            <button
              onClick={() => navigate('/categories')}
              className="cursor-pointer group flex items-center gap-3 border-b border-[#191919] pb-2 font-inter text-[12px] font-semibold text-[#191919] hover:text-[#F06432] transition-colors duration-300"
            >
              {secondBtnContent}

              <img
                src={arrow}
                alt=""
                className="w-4 h-4 shrink-0 object-contain transition-transform duration-300 group-hover:translate-x-2"
              />
            </button>
          )}

        </div>
      </div>

      <div className="flex justify-center items-center min-w-0 w-full">
        <img
          src={bg || homeHero}
          alt="TechVault electronics collection"
          className="w-full h-auto max-h-[350px] sm:max-h-[450px] lg:max-h-[610px] max-w-[582px] object-contain"
        />
      </div>

    </section>
  )
}
