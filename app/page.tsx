
import Image from "next/image";

export default function Home() {

  return (
    <div>
      {/* Header Timer */}
      <section className="relative">
        <Image
          src="/image.png"
          width={1920}
          height={1080}
          alt="Picture of the author"
          className="w-full h-screen object-cover opacity-40"
        />

        <div className="absolute top-1/2 left-16 sm:left-24 md:left-28 lg:left-32 transform -translate-y-1/2 w-[calc(100%-5rem)] sm:w-[calc(100%-7rem)] md:w-[calc(100%-8rem)] lg:w-auto max-w-[85%] md:max-w-2xl lg:max-w-4xl pr-4">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-tight mb-4 sm:mb-6 md:mb-8 lg:mb-10 font-serif text-white uppercase break-words">
            ACCOMPLISSEZ VOS <br />
            REVES EN REALITE</h1>
          <button className="bg-amber-200 text-black font-semibold py-2 px-4 sm:py-3 sm:px-6 md:py-4 md:px-8 rounded-full shadow-lg transition text-xs sm:text-sm md:text-base lg:text-lg whitespace-normal sm:whitespace-nowrap leading-tight max-w-full">
            Decouvrir nos biens et nos services
          </button>
        </div>
      </section>

      <section className="bg-black py-4 px-4 sm:px-6 md:px-12 lg:pl-32 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-white text-xs sm:text-sm font-orbitron text-center sm:text-left">
          <p>Moscou et Banlieue, 104a</p>
          <p className="whitespace-nowrap">+7 (495) 123-45-67 | +7 (495) 987-76-54</p>
        </div>

        <div className="text-white font-orbitron">
          <span className="text-3xl sm:text-4xl md:text-5xl font-bold">01</span>
          <span className="text-gray-400"> / 03</span>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:pl-32">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 md:gap-8 lg:gap-12">
          <div className="w-full lg:max-w-2xl">
            <h1 className="text-amber-200 font-bold font-orbitron text-2xl sm:text-3xl mb-4">01</h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-orbitron text-white mb-4 md:mb-6">О КОМПАНИИ</h2>
            <div className="space-y-4 md:space-y-6">
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt libero non maxime. Saepe, dicta, enim quae numquam quam vero dolores error quasi ea sequi obcaecati quas! Quaerat architecto non cupiditate!
              </p>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda sit ab nisi non iusto expedita commodi culpa iure suscipit beatae, nam asperiores velit ipsam? Quisquam veniam ad rem voluptatem eos?
              </p>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit, velit, provident voluptates temporibus sint rem nulla labore a repellat neque illo. Nihil ea corporis, magnam expedita facere quisquam aliquam corrupti.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-auto lg:flex-shrink-0">
            <Image
              src="/maison.png"
              alt="Picture of the author"
              width={1600}
              height={500}
              className="border-2 sm:border-4 border-white shadow-2xl object-cover w-full lg:w-auto max-w-full"
            />
          </div>
        </div>
      </section>
      <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:pl-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-white font-orbitron">

          <div>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">15</h3>
            <p className="text-gray-400 uppercase text-xs sm:text-sm">лет<br />на рынке</p>
          </div>


          <div>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">185</h3>
            <p className="text-gray-400 uppercase text-xs sm:text-sm">уникальных<br />проектов</p>
          </div>

          <div>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">110</h3>
            <p className="text-gray-400 uppercase text-xs sm:text-sm">человек<br />в штате</p>
          </div>

          <div>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">+5</h3>
            <p className="text-gray-400 uppercase text-xs sm:text-sm">архитекторов<br />в швеции</p>
          </div>
        </div>
      </section>
    </div>


  );
}
