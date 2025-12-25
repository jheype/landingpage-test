import { FiX } from "react-icons/fi"

export default function Navbar() {
  return (
    <nav data-aos="fade-right" className="flex justify-center mt-5">
      <div className="bg-gradient-to-r from-neutral-100 via-neutral-500 to-neutral-800 p-[1px] rounded-full">
        <div className="h-12 flex items-center bg-black rounded-full">
          <ul className="flex items-center gap-8 text-neutral-300 font-medium pl-1 pr-1">
            <li>
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-neutral-800 hover:bg-neutral-600 transition cursor-pointer">
                <FiX size={18} className="text-neutral-300" />
              </div>
            </li>
            <li>
              <a className="cursor-pointer hover:text-white transition">
                Home
              </a>
            </li>
            <li className="relative">
              <a className="cursor-pointer text-white">
                Pricing
              </a>
                  <span
                    className="
                        absolute
                        left-1/2 -translate-x-1/2
                        -bottom-[2px]
                        rounded-full
                        w-[15px]
                        bg-white
                        shadow-[0_0_20px_7px_rgba(255,255,255,0.8)]
                    "
                    />
            </li>
            <li>
              <a className="cursor-pointer hover:text-white transition">
                FAQ
              </a>
            </li>
            <li>
              <a className="cursor-pointer hover:text-white transition">
                Contact
              </a>
            </li>
            <li>
              <a className="bg-white text-black h-10 px-5 flex items-center rounded-full font-semibold hover:bg-gray-200 transition cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.8)]">
                Download
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
