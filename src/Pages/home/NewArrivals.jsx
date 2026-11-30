
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productService } from '../../Helpers/productService'
import arrow from '../../assets/icons/pointer.png'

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
    <section className="bg-[#F6F3EC] text-[#191919] px-5 sm:px-8 lg:px-[5%] py-16 lg:py-32 grid grid-cols-1 lg:grid-cols-[342px_1fr] gap-10 lg:gap-16 items-start">

      {/* LEFT */}
      <div>
        <p className="text-[10px] font-inter font-bold tracking-[0.18em] text-[#F06432] mb-3.5">
          RECENTLY LANDED
        </p>

        <h2 className="font-heading text-8xl lg:text-[56px] font-bold tracking-[-0.04em] leading-[1.04]">
          NEW
          <br />
          ARRIVALS
        </h2>

        <p className="text-[13px] font-inter leading-5.5 text-[#706F69] max-w-65 mt-1 mb-2">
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

      {/* RIGHT */}
      <div className="border-t border-[#E7E2D9]">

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

        {!loading && !error && arrivals.map((item, index) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
            className="group grid grid-cols-[20px_72px_1fr_auto] lg:grid-cols-[24px_72px_1fr_auto] gap-x-5 ml-8 items-center py-[21px] border-b border-[#E7E2D9] text-[#191919] no-underline cursor-pointer"
          >
            <span className="font-inter text-[9px] text-[#F06432]">
              0{index + 1}
            </span>

            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-[72px] h-[72px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
            />

            <div className="min-w-0 pl-2">
              <p className="text-[13.5px] font-inter tracking-[0.15em] text-[#706F69] mb-1">
                {item.brand || item.category}
              </p>

              <h3 className="text-base font-heading font-medium leading-6">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-sm font-medium font-heading">
                ${Number(item.price).toFixed(2)}
              </span>

              <img
                src={arrow}
                alt=""
                className="w-4 h-4 object-contain transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}

      </div>
    </section>
  )
}
