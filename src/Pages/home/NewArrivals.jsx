
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productService } from '../../Helpers/productService'
import arrow from '../../assets/icons/pointer.png'

const getDiscountedPrice = (product) => {
  const originalPrice = Number(product.price)
  const discount = Number(product.discountPercentage)

  if (!Number.isFinite(originalPrice) || !Number.isFinite(discount)) {
    return originalPrice
  }

  if (discount <= 0 || discount >= 100) {
    return originalPrice
  }

  return originalPrice * (1 - discount / 100)
}

const hasValidDiscount = (product) => {
  const discount = Number(product.discountPercentage)

  return Number.isFinite(discount) && discount > 0 && discount < 100
}

export default function NewArrivals() {
  const [arrivals, setArrivals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const getArrivals = async () => {
      try {
        setLoading(true)
        setError('')

        const products = await productService.getAllProducts(
          controller.signal
        )

        setArrivals(products.slice(0, 3))
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || 'Failed to load products')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    getArrivals()

    return () => controller.abort()
  }, [])

  return (
    <section className="bg-[#F6F3EC] text-[#191919] px-5 sm:px-8 lg:px-[5%] py-16 sm:py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

      <div>
        <p className="text-[10px] font-inter font-bold tracking-[0.18em] text-[#F06432] mb-3.5">
          RECENTLY LANDED
        </p>

        <h2 className="font-heading text-5xl sm:text-6xl lg:text-[56px] font-bold tracking-[-0.04em] leading-[1.04]">
          NEW
          <br />
          ARRIVALS
        </h2>

        <p className="text-[13px] font-inter leading-5 text-[#706F69] max-w-[260px] mt-2 mb-4">
          Fresh tools and smart upgrades, without the endless scroll.
        </p>

        <Link
          to="/products"
          className="group inline-flex items-center gap-3 border-b border-[#191919] pb-2 text-[10px] font-inter font-semibold text-[#191919] no-underline hover:opacity-70 transition duration-300 cursor-pointer"
        >
          See what's new

          <img
            src={arrow}
            alt=""
            className="w-4 h-4 object-contain transition-transform duration-300 group-hover:translate-x-2"
          />
        </Link>
      </div>

      <div className="border-t border-[#E7E2D9] w-full min-w-0">

        {loading && (
          <p className="py-8 text-sm text-[#706F69]">
            Loading products...
          </p>
        )}

        {error && (
          <p className="py-8 text-sm text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && arrivals.length === 0 && (
          <p className="py-8 text-sm text-[#706F69]">
            No products available.
          </p>
        )}

        {!loading && !error && arrivals.map((item, index) => {
          const originalPrice = Number(item.price)
          const hasDiscount = hasValidDiscount(item)

          const discountedPrice = hasDiscount
            ? getDiscountedPrice(item)
            : originalPrice

          return (
            <Link
              key={item.id}
              to={`/products/${item.id}`}
              className="group flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-5 py-5 sm:py-[21px] border-b border-[#E7E2D9] text-[#191919] no-underline cursor-pointer w-full min-w-0"
            >

              <span className="font-inter text-[9px] text-[#F06432]">
                0{index + 1}
              </span>

              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-14 h-14 sm:w-[72px] sm:h-[72px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
              />

              <div className="min-w-0 sm:pl-2">
                <p className="text-[10px] sm:text-[13.5px] font-inter tracking-[0.1em] sm:tracking-[0.15em] text-[#706F69] mb-1 truncate">
                  {item.brand || item.category}
                </p>

                <h3 className="text-sm sm:text-base font-heading font-medium leading-5 sm:leading-6 line-clamp-2">
                  {item.title}
                </h3>
              </div>

              <div className="col-start-3 sm:col-start-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-6 mt-2 sm:mt-0 min-w-0">

                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm font-medium font-heading whitespace-nowrap">
                    ${discountedPrice.toFixed(2)}
                  </span>

                  {hasDiscount && (
                    <span className="text-xs text-[#706F69] line-through whitespace-nowrap">
                      ${originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <img
                  src={arrow}
                  alt=""
                  className="w-4 h-4 shrink-0 object-contain transition-transform duration-300 group-hover:translate-x-1"
                />

              </div>
            </Link>
          )
        })}

      </div>
    </section>
  )
}
