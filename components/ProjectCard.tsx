import Image from 'next/image'

interface ProjectCardProps {
  number: string
  title: string
  imageSrc: string
  description: string
  isExpanded: boolean
  isAnyExpanded: boolean
  onClick: () => void
}

export default function ProjectCard({ number, title, imageSrc, description, isExpanded, isAnyExpanded, onClick }: ProjectCardProps) {
  const widthClass = isExpanded
    ? 'sm:w-[40%]'
    : isAnyExpanded
    ? 'sm:w-[20%]'
    : 'sm:w-[25%]'

  return (
    <div
      className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ease-in-out h-[50vh] sm:h-screen w-full ${widthClass} sm:flex-shrink-0`}
      onClick={onClick}
    >
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          priority={number === "01"}
        />
      </div>

      {/* Overlay avec gradient */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        isExpanded
          ? 'bg-gradient-to-b from-black/90 via-black/60 to-black/30'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent opacity-80 group-hover:opacity-90'
      }`}></div>

      {/* Contenu */}
      <div className="relative z-10 h-full flex flex-col justify-start p-4 sm:p-6 md:p-8 lg:p-12">
        <p className="text-white/70 text-xs sm:text-sm md:text-base font-medium tracking-wider mb-1 sm:mb-2">{number}</p>
        <h3 className={`text-white font-bold leading-tight transition-all duration-500 ${
          isExpanded
            ? 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6'
            : 'text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl group-hover:translate-x-2'
        }`}>
          {title}
        </h3>

        {/* Description qui se déroule */}
        <div className={`overflow-hidden transition-all duration-700 ease-in-out ${
          isExpanded ? 'max-h-96 opacity-100 mt-2 sm:mt-4' : 'max-h-0 opacity-0'
        }`}>
          <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
