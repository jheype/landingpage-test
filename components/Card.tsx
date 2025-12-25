import { FiCheck } from "react-icons/fi"

interface CardProps {
    planLabel: string
    title: string
    features: string[]
    buttonText: string
    buttonClassName?: string
}

export default function Card( {
    planLabel,
    title,
    features,
    buttonText,
    buttonClassName = "",
}: CardProps) {
    return (
      <div className="w-[420px] min-h-[520px] bg-white/1 backdrop-blur-md border border-white/20 rounded-xl cursor-pointer  transition-all duration-300 hover:translate-y-[-8px] shadow-[inset_0_0_12px_rgba(255,255,255,0.15)]">
        <div>
          <p className="text-neutral-100/50 text-xs tracking-wide px-6 pt-6">
            {planLabel}
          </p>
  
          <h1
            className="
              text-5xl font-semibold
              bg-gradient-to-r
              from-white
              via-white/10
              to-transparent
              bg-clip-text
              text-transparent
              px-6
              pb-12
              pt-4
            "
          >
            {title}
          </h1>
  
          <div className="border w-full border-white/20"></div>
  
          <ul className="flex flex-col gap-8 text-neutral-500/80 p-10">
            {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <div className="h-7 w-7 rounded-full bg-neutral-900 flex items-center justify-center shadow-[inset_0_0_12px_rgba(255,255,255,0.15)]">
                <FiCheck size={15} className="text-neutral-100" />
              </div>
              <span>{feature}</span>
            </li>
            ))}           
  
            {/* Botão */}
            <div className={`flex items-center justify-center bg-black mt-12 p-3 text-neutral-300 rounded-full border border-white/20 transition duration-300 ease-in-out hover:scale-105 cursor-pointer  shadow-[0px_8px_20px_1px_rgba(255,255,255,0.10)] ${buttonClassName}`}>
              <button className="text-sm font-medium cursor-pointer">
                {buttonText}
              </button>
            </div>
          </ul>
        </div>
      </div>
    )
}