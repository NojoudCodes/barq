import StepsCard from "../ui/StepsCard";

export default function Howitworks() {
  return (
     <section id="howitworks" className="my-16 sm:my-20 lg:my-28">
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
  )
}
