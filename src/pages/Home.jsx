import Header from "../components/layout/Header";
import Hero from "../components/layout/Hero";
import StatsCard from "../components/ui/StatsCard";

import { IoTimerOutline } from "react-icons/io5";
import { SlPeople } from "react-icons/sl";
import { FaOpencart, FaStore } from "react-icons/fa";
import StepsCard from "../components/ui/StepsCard";
import RestaurantCard from "../components/ui/RestaurantCard";

export default function Home() {
  return (
    <>
      <header className="min-h-screen bg-background pt-4">
        <Header />
        <Hero />

        {/* CTA / Stats */}
        <section className="my-16 border-t border-b border-borders py-12 sm:my-20 sm:py-16 lg:my-28 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-10">
            <StatsCard
              icon={IoTimerOutline}
              title="التوصيل"
              value="25"
              desc="دقيقة متوسط التوصيل"
              color="text-secondary"
            />

            <StatsCard
              icon={SlPeople}
              title="شريك"
              value="500"
              desc="متجر ومطعم شريك"
              color="text-accent"
            />

            <StatsCard
              icon={FaStore}
              title="مدينة"
              value="12"
              desc="مدينة نغطيها"
              color="text-error"
            />

            <StatsCard
              icon={FaOpencart}
              title="طلب"
              value="200k"
              desc="طلب يوصل شهريًا"
              color="text-primary"
            />
          </div>
        </section>

        {/* How it works */}
        <section className="my-16 sm:my-20 lg:my-28">
          <div className="mb-8 px-4 sm:px-6 lg:px-10">
            <h6 className="text-cta">آلية العمل</h6>

            <h3 className="pt-4 pb-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              ثلاث خطوات بس بينك وبين
              <br className="hidden sm:block" />
              طلبك
            </h3>

            <p className="max-w-2xl pb-4 text-sm leading-7 text-paragraph sm:text-base">
              ما تحتاج تعقيد. من لحظة الطلب لين يوصلك، كل شي واضح وسريع.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
            <StepsCard
              number="01"
              title="اطلب من التطبيق"
              desc="اختر مطعمك أو متجرك المفضل، وأضف طلبك بضغطة زر."
            />

            <StepsCard
              number="02"
              title="نجهّز طلبك"
              desc="المتجر يجهّز طلبك فورًا، وأقرب كابتن برق يتحرك نحوه."
            />

            <StepsCard
              number="03"
              title="يوصلك بسرعة"
              desc="تابع طلبك لحظة بلحظة من لحظة التجهيز إلى باب بيتك."
            />
          </div>
        </section>

        {/* What we offer */}
        <section className="bg-background py-12 sm:py-16 lg:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row-reverse lg:items-center lg:gap-16 lg:px-8">
            
            {/* Text */}
            <div className="w-full text-right lg:w-2/5">
              <div>
                <span className="mb-4 inline-flex rounded-full bg-sage/25 px-4 py-2 text-sm font-bold text-primary-mark sm:py-3">
                  ايش نوصل
                </span>

                <h2 className="text-3xl font-extrabold leading-tight text-paragraph sm:text-4xl md:text-5xl">
                  كل احتياجاتك في تطبيق واحد
                </h2>

                <p className="mt-4 max-w-lg text-base leading-8 text-paragraph/60 sm:mt-5 sm:text-lg">
                  اطلب كل اللي تحتاجه بسهولة، من مكان واحد وبخطوات بسيطة.
                </p>
              </div>
            </div>

            {/* Cards */}
            <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:w-3/5">
              
              <div>
                <div className="card min-h-36 cursor-pointer border border-cta/15 bg-[#FFF0E5] text-primary-mark shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:min-h-40">
                  <div className="card-body justify-between p-4 sm:p-6">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FFD9BE] text-cta sm:size-12">
                      {/* SVG */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
                        <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" />
                        <path d="m2.1 21.8 6.4-6.3" />
                        <path d="m19 5-7 7" />
                      </svg>
                    </div>

                    <h3 className="text-base font-bold sm:text-xl">
                      مطاعم
                    </h3>
                  </div>
                </div>
              </div>

              <div>
                <div className="card min-h-36 cursor-pointer border border-sage/30 bg-[#EEF2EC] text-primary-mark shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:min-h-40">
                  <div className="card-body justify-between p-4 sm:p-6">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#DCE5D8] text-primary-mark sm:size-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </div>

                    <h3 className="text-base font-bold sm:text-xl">
                      سوبرماركت
                    </h3>
                  </div>
                </div>
              </div>

              <div>
                <div className="card min-h-36 cursor-pointer border border-sage/25 bg-[#F0F4EE] text-primary-mark shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:min-h-40">
                  <div className="card-body justify-between p-4 sm:p-6">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#DDE8D9] text-primary-mark sm:size-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 0 0 7 7Z" />
                        <path d="m8.5 8.5 7 7" />
                      </svg>
                    </div>

                    <h3 className="text-base font-bold sm:text-xl">
                      صيدليات
                    </h3>
                  </div>
                </div>
              </div>

              <div>
                <div className="card min-h-36 cursor-pointer border border-cta/15 bg-[#FFF2E8] text-primary-mark shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:min-h-40">
                  <div className="card-body justify-between p-4 sm:p-6">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FFE0CC] text-cta sm:size-12">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1" />
                        <path d="M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
                        <circle cx="12" cy="8" r="2" />
                        <path d="M12 10v12" />
                      </svg>
                    </div>

                    <h3 className="text-base font-bold sm:text-xl">
                      ورد وهدايا
                    </h3>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Restaurants */}
        <section className="mt-16 pb-12 sm:mt-20 sm:pb-16 lg:mt-28">
          <div className="mb-8 px-4 sm:px-6 lg:px-10">
            <h6 className="text-cta">الأكثر طلباً</h6>

            <h3 className="pt-4 pb-2 text-3xl font-extrabold leading-tight sm:text-4xl">
              مطاعم يحبها الناس قريبة منك
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
            <RestaurantCard
              title="مطبخ الأصايل"
              desc="مأكولات شعبية"
              icon={IoTimerOutline}
              rating="٤.٨"
              time="٢٠ د"
            />

            <RestaurantCard
              title="أخضر بويل"
              desc="صحي وسلطات"
              icon={IoTimerOutline}
              rating="٤.٧"
              time="١٥ د"
            />

            <RestaurantCard
              title="توست وقهوة"
              desc="فطور وقهوة"
              icon={IoTimerOutline}
              rating="٤.٩"
              time="١٨ د"
            />

            <RestaurantCard
              title="نار وفحم"
              desc="مشاوي"
              icon={IoTimerOutline}
              rating="٤.٥"
              time="٢٨ د"
            />
          </div>
        </section>

        {/* Download App */}
        <section className="mt-16 flex items-center justify-center bg-background p-4 sm:mt-20 sm:p-6 md:p-8 lg:mt-28">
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
      </header>
    </>
  );
}