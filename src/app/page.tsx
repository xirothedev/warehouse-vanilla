import Image from "next/image";
import { GoArrowRight } from "react-icons/go";

export default function Home() {
  return (
    <main className="py-16">
      <div className="relative md:py-24">
        <div className="">
          <h1 className="text-7xl xl:max-w-[700px] text-[80px] font-bold text-[#212353] mb-12">Save your data storage here.</h1>
          <p className="xl:max-w-[380px] mb-12 text-[#566671] text-lg font-normal">Data Warehouse is a data storage area that has been tested for security, so you can store your data here safely but not be afraid of being stolen by others.</p>
          <button className="flex py-4 px-8 bg-[#9C69E2] text-white rounded-full text-lg">Learn more</button>
        </div>
        <Image src="/thumbnail.png" alt="Thumbnail" width={0} height={0} className="w-[70%] h-auto absolute bottom-0 right-0" sizes="100w" />
      </div>

      <div className="mt-40 rounded-[50px] bg-[#F7E5F2] px-12 flex items-center xl:gap-x-[60px]">
        <Image src="/various.png" alt="Various" width={0} height={0} sizes="100w" className="min-h-[500px] w-auto flex-1" />
        <div className="flex-1">
          <h1 className="text-[#212353] text-5xl font-semibold mb-12">We are a high-level data storage bank</h1>
          <p className="text-[#91949F]">The place to store various data that you can access at any time through the internet  and where you can carry it. This very flexible storage area has a high level of security. To enter into your own data you must enter the password that you created when you registered in this Data Warehouse.</p>
        </div>
      </div>
      <div className="mt-40 grid grid-cols-2">
        <div className="col-span-full flex flex-col items-center mb-24">
          <h2 className="text-[#212353] text-5xl font-semibold mb-12">Features</h2>
          <p className="text-[#91949F] text-lg max-w-[584px] text-center">Some of the features and advantages that we provide for those of you who store data in this Data Warehouse.</p>
        </div>

        {[1, 2, 3, 4].map((v, i) => {
          return (
            <div className="w-full h-[358px] relative" key={i}>
              <div className="absolute -z-50 flex justify-center left-24">
                <Image sizes="100w" src="/feature-bg-1.png" alt="Feature Background 1" width={0} height={0} className="max-w-[400px] w-full h-auto" />
              </div>
              <div className="aboslute h-full z-999 flex gap-x-4 items-center">
                <Image src="/feature-icon-1.png" alt="Feature Icon 1" width={0} height={0} sizes="100w" className="max-w-[120px] xl:max-w-[232px] flex-1 w-full h-auto" />
                <div className="flex flex-col gap-y-6 max-w-[220px]">
                  <h4 className="text-[#212353] text-2xl">Search Data</h4>
                  <p className="italic text-[#91949F]">Don’t worry if your data is very large, the Data Warehouse provides a search engine, which is useful for making it easier to find data effectively saving time.</p>
                  <button className="flex items-center gap-2 group cursor-pointer"><span className="group-hover:text-[#B58FE9] font-semibold transition-all duration-300">Learn more</span><GoArrowRight className="text-lg text-[#B58FE9] group-hover:translate-x-1 transition-all duration-300" /></button>
                </div>
              </div>
            </div>

          )
        })}

      </div>
    </main>
  );
}
