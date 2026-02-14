export default function Flow() {
  const steps = [
    {
      number: "01",
      title: "公式LINEで予約",
      description:
        "まずは公式LINEを友だち追加。ご希望の日時とプラン（通常 or 特急・時間外）をお伝えください。",
      icon: (
        <svg
          className="w-7 h-7"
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
    },
    {
      number: "02",
      title: "事前決済",
      description:
        "LINEでのご予約後、3日以内に事前決済をお願いいたします。決済完了で予約確定となります。",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
          />
        </svg>
      ),
    },
    {
      number: "03",
      title: "当日 事務所へ来所",
      description:
        "予約日時に事務所へお越しください。駐車場完備。お持ち物は本人確認書類（写真付き）をお忘れなく。",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      number: "04",
      title: "署名完了（約3分）",
      description:
        "行政書士が証人欄に署名いたします。所要時間はわずか3分程度。届出書をお受け取りになり、お手続き完了です。",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="flow" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            ご利用の流れ
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-text text-base md:text-lg">
            LINEで予約して、当日来所するだけ。かんたん4ステップ。
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-0">
            {steps.map((step, index) => (
              <div key={index} className="relative flex gap-6">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center text-white shrink-0">
                    {step.icon}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-medium min-h-[60px]" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-gold font-bold text-sm">
                      STEP {step.number}
                    </span>
                    <h3 className="text-navy font-bold text-lg">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-text text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 持ち物チェックリスト */}
        <div className="max-w-3xl mx-auto mt-12 bg-gray-light rounded-lg p-6 md:p-8">
          <h3 className="text-navy font-bold text-lg mb-4">
            当日の持ち物チェックリスト
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-navy font-bold text-sm mb-2">
                2人揃って来所する場合
              </h4>
              <ul className="space-y-2 text-sm text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-gold shrink-0">&#9744;</span>
                  それぞれの本人確認書類（写真付き）
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-navy font-bold text-sm mb-2">
                1人のみ来所する場合
              </h4>
              <ul className="space-y-2 text-sm text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-gold shrink-0">&#9744;</span>
                  記入済みの届出書
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold shrink-0">&#9744;</span>
                  来所者の本人確認書類（写真付き）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold shrink-0">&#9744;</span>
                  来られない方の本人確認書類の写し
                </li>
              </ul>
              <p className="text-xs text-gray-text mt-2">
                ※ 必要に応じて、来られない方にお電話で確認させていただく場合があります。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
