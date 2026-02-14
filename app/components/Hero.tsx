import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center pt-16">
      {/* Background image */}
      <Image
        src="/zimusho2.jpg"
        alt="ねこのて行政書士事務所"
        fill
        className="object-cover"
        priority
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/75" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="text-center">
          {/* Accent line */}
          <div className="w-12 h-1 bg-gold mx-auto mb-8" />

          <p className="text-gold-light text-sm md:text-base tracking-widest mb-4">
            浜松市の証人代行サービス
          </p>

          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            「証人が見つからない」
            <br />
            その悩み、
            <br className="md:hidden" />
            行政書士が解決します。
          </h1>

          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            婚姻届・離婚届・養子縁組届の証人2名分の署名を代行。
            <br className="hidden md:block" />
            国家資格者だから守秘義務も安心。最短3分で完了します。
          </p>

          <p className="text-gray-400 text-sm mb-10">
            ねこのて行政書士事務所（浜松市中央区）
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-white text-navy font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-base"
            >
              公式LINEで予約する
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center border-2 border-white/30 text-white font-medium px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-base"
            >
              料金を確認する
            </a>
          </div>

          <p className="text-gray-400 text-xs mt-6">
            証人2名で税込 8,800円〜 ／ 事前決済・来所3分で完了
          </p>
        </div>
      </div>
    </section>
  );
}
