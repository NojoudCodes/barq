export default function DownloadApp() {
  return (
    <section id="downloadapp" className="mt-16 flex items-center justify-center bg-background p-4 sm:mt-20 sm:p-6 md:p-8 lg:mt-28">
      <div className="flex w-full max-w-7xl flex-col items-center justify-between gap-10 rounded-3xl bg-primary-mark p-6 text-white shadow-lg sm:p-8 md:p-12 lg:flex-row">
        <div className="w-full max-w-xl flex-1 space-y-5 text-center md:space-y-6 lg:text-right">
          <h2 className="text-3xl font-bold leading-tight tracking-wide sm:text-4xl">
            حمّل برق وجرب الفرق
          </h2>
          <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
            وصّل طلبك بضغطة، وتابعه لحظة بلحظة لين يوصل باب بيتك.
            متوفر لكل الجوالات.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start sm:gap-4">
            <a
              href="#"
              className="btn btn-outline rounded-xl border-white/40 px-4 font-medium capitalize text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-primary-mark sm:px-6"
            >
              App Store
            </a>

            <a
              href="#"
              className="btn btn-outline rounded-xl border-white/40 px-4 font-medium capitalize text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-primary-mark sm:px-6"
            >
              Google Play
            </a>
          </div>
        </div>
        <div className="flex w-full flex-1 items-center justify-center lg:w-auto">
          <div className="relative h-72 w-36 rounded-2xl border-2 border-white/20 p-2 sm:h-80 sm:w-40 md:h-96 md:w-48 md:rounded-[2.5rem] md:p-3">
            <div className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30 sm:w-12" />
          </div>
        </div>
      </div>
    </section>
  )
}
