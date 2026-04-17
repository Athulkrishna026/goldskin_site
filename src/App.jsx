import girlImg from "./assets/girl.png";
import productImg from "./assets/product.webp";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7e4e8] overflow-hidden font-sans">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 py-6 lg:py-8 relative">
        
        {/* Header */}
        <header className="flex items-center justify-between">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#7a6ad8] font-serif tracking-tight">
            GoldSkin
          </h1>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-gray-700 font-medium text-base lg:text-lg">
            <a
              href="#"
              className="text-[#7a6ad8] underline underline-offset-4 decoration-2"
            >
              Home
            </a>
            <a href="#" className="hover:text-[#7a6ad8] transition">
              About Us
            </a>
            <a href="#" className="hover:text-[#7a6ad8] transition">
              Services
            </a>
            <a href="#" className="hover:text-[#7a6ad8] transition">
              Contact Us
            </a>
          </nav>

          <button className="bg-[#f4979f] text-white px-5 sm:px-6 lg:px-8 py-3 rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#ee858f] transition shadow-sm">
            Contact Us
          </button>
        </header>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 items-center mt-8 lg:mt-10">
          
          {/* Left Content */}
          <div className="relative z-10">
            <h2 className="font-serif text-[#111827] leading-[0.88] font-medium text-[44px] sm:text-[60px] md:text-[78px] lg:text-[95px] xl:text-[108px]">
              <span className="block whitespace-nowrap">Happy Future</span>
              <span className="block whitespace-nowrap">Skincare Shop</span>
            </h2>

            {/* Product Card + Vertical Text */}
            <div className="mt-8 sm:mt-10 flex items-start gap-4 sm:gap-6">
              
              {/* Product Card */}
              <div className="bg-[#f3c7cc] rounded-[28px] sm:rounded-[32px] p-4 sm:p-5 w-[270px] sm:w-[320px] md:w-[340px] shadow-sm border border-[#e7bcc1]">
                <div className="bg-[#f6d3d8] rounded-[22px] h-[220px] sm:h-[250px] md:h-[270px] flex items-center justify-center relative overflow-hidden">
                  
                  {/* Product Image */}
                  <img
                    src={productImg}
                    alt="Cream Product"
                    className="w-28 h-40 sm:w-32 sm:h-44 md:w-36 md:h-48 object-contain rotate-[-28deg] drop-shadow-xl"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[26px] sm:text-[32px] leading-none font-semibold text-[#1f2937]">
                      Cream Light
                    </h3>
                    <div className="flex gap-1 text-black mt-3 text-lg">
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>
                  </div>

                  <p className="text-[34px] sm:text-[42px] font-bold text-[#7a6ad8] leading-none font-serif">
                    $20.00
                  </p>
                </div>
              </div>

              {/* Vertical Text */}
              <div className="hidden sm:flex flex-col items-center pt-2">
                <span className="text-3xl text-[#111827] leading-none mb-2">✦</span>
                <p className="rotate-180 [writing-mode:vertical-rl] font-serif text-[34px] md:text-[42px] font-semibold text-[#111827] leading-none">
                  Our Product
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-8 sm:mt-10 text-gray-600 max-w-md text-sm sm:text-base leading-relaxed">
              Li Europan lingues es membres del sam familie. Lor separat
              existentie es un myth.
            </p>

            {/* CTA */}
            <button className="mt-6 sm:mt-8 border border-[#4b5563] px-8 sm:px-10 py-3 sm:py-4 rounded-full text-lg sm:text-xl font-semibold text-[#1f2937] hover:bg-white/30 transition">
              Shop Now
            </button>
          </div>

          {/* Right Image Section */}
          <div className="relative flex justify-center items-center min-h-[550px] sm:min-h-[650px] lg:min-h-[780px]">
            
            {/* Pink main blob */}
            <div className="absolute z-0 w-[320px] h-[340px] sm:w-[430px] sm:h-[470px] md:w-[500px] md:h-[540px] lg:w-[580px] lg:h-[620px] bg-[#efc1c5] rounded-[48%_52%_45%_55%/50%_45%_55%_50%]" />

            {/* Inner outline */}
            <div className="absolute z-0 w-[380px] h-[380px] sm:w-[500px] sm:h-[520px] md:w-[590px] md:h-[590px] lg:w-[660px] lg:h-[660px] border border-[#8d8ca0] rounded-[52%_48%_58%_42%/45%_55%_45%_55%]" />

            {/* Outer outline */}
            <div className="absolute z-0 w-[420px] h-[420px] sm:w-[560px] sm:h-[580px] md:w-[650px] md:h-[650px] lg:w-[760px] lg:h-[760px] border border-[#8d8ca0] rounded-[46%_54%_44%_56%/54%_46%_54%_46%]" />

            {/* Decorative stars */}
            <span className="absolute left-[8%] top-[25%] text-4xl text-[#111827] z-10">✦</span>
            <span className="absolute left-[18%] bottom-[22%] text-4xl text-[#111827] z-10">✦</span>

            {/* Girl Image */}
            <img
              src={girlImg}
              alt="Skincare Model"
              className="relative z-10 w-[320px] sm:w-[420px] md:w-[500px] lg:w-[580px] xl:w-[650px] object-contain drop-shadow-2xl"
            />
          </div>
        </section>

        {/* Bottom Decorative Shapes */}
        <div className="hidden lg:block pointer-events-none">
          <div className="absolute left-[-80px] bottom-[-10px] w-[240px] h-[100px] bg-[#d9c2df] rounded-t-[120px] opacity-70"></div>
          <div className="absolute left-[42%] bottom-[-20px] w-[320px] h-[110px] border border-[#8d8ca0] rounded-t-[160px] opacity-80"></div>
          <div className="absolute right-[12%] bottom-[-5px] w-[250px] h-[90px] bg-[#d9c2df] rounded-t-[120px] opacity-60"></div>
        </div>
      </div>
    </div>
  );
}