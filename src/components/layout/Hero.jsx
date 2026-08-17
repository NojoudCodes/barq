import { BsLightningCharge } from "react-icons/bs";
import TangerineButton from "../../components/ui/TangerineButton";
import app from '../../assets/images/app.png';

export default function Hero() {
  return (
    <div className="hero bg-background mt-20">
      <div className="hero-content flex-col lg:flex-row-reverse w-full">
        <img
          src={app}
          alt="barq mockup app"
          className="w-150"
        />
        <div className="w-full">
          <div className="badge bg-cards text-primary-mark p-5 mb-7 rounded-full">
            <BsLightningCharge size={20} />
            توصيل سريع لكل شي تحتاجه
          </div>
          <h1 className="text-7xl font-bold">
            طلبك يوصل <br />
            <span className="text-tangerine">
              قبل ما يبرد
            </span>
          </h1>
          <p className="py-6 font-light text-paragraph">
            من أقرب مطعم أو سوبرماركت لباب بيتك، برق يوصلك أسرع مما تتوقع،  <br />
            وتتابع طلبك لحظة بلحظة من التطبيق.
          </p>
          <div className="flex gap-5">
            <TangerineButton
              text='حمل التطبيق الآن'
            />
            <button
              className="hover:bg-black hover:text-white border py-3 px-6 rounded-full font-semibold 
              text-[15px] cursor-pointer"
            >
                شوف كيف يعمل
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
