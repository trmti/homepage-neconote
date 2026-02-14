import Image from "next/image";

export default function Features() {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      title: "国家資格者による安心と守秘義務",
      description:
        "行政書士は法律で守秘義務が課された国家資格者です。お客様の届出内容やプライバシーを厳格にお守りします。離婚届や養子縁組届など、デリケートな内容でも安心してご依頼ください。",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "スピーディーな対応（最短3分）",
      description:
        "公式LINEでご予約いただき、当日事務所にお越しいただくだけ。署名は3分程度で完了します。急ぎで証人が必要な方もスムーズに手続きできます。",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
      title: "届出に関する相談もOK",
      description:
        "証人の署名だけでなく、届出に伴う手続き（氏の変更、各種支援制度など）についてもご相談いただけます。行政書士ならではの専門知識でサポートします。",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
      title: "駐車場完備・アクセス便利",
      description:
        "浜松市中央区上新屋町の事務所には駐車場を完備。お車でお越しいただけるので、お忙しい方や遠方の方もお気軽にどうぞ。",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      title: "保護猫がいる癒やしの事務所",
      description:
        "事務所には保護猫の「太助」と「ゆき」がお出迎え。緊張しがちな手続きも、猫たちがいるアットホームな空間でリラックスして進められます。※猫ハラスメントにご注意ください。",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "明朗な料金体系",
      description:
        "証人2名分で税込8,800円（通常プラン）と、わかりやすい料金設定。追加費用は一切ありません。事前決済なので当日は手続きに集中できます。",
    },
  ];

  return (
    <section id="features" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            選ばれる6つの理由
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-text text-base md:text-lg">
            浜松市で証人代行をお探しなら、ねこのて行政書士事務所にお任せください。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-medium rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-navy mb-4">{feature.icon}</div>
              <h3 className="text-navy font-bold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* 事務所の雰囲気 */}
        <div className="mt-16 relative rounded-lg overflow-hidden">
          <div className="relative h-64 md:h-80">
            <Image
              src="/zimusho3.jpg"
              alt="ねこのて行政書士事務所の雰囲気"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-navy/60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white text-lg md:text-2xl font-bold text-center px-4 leading-relaxed">
                アットホームな雰囲気の事務所で
                <br />
                リラックスしてお手続きいただけます
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
