export default function Pricing() {
  return (
    <section id="pricing" className="bg-gray-light py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            料金プラン
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto mb-4" />
          <p className="text-gray-text text-base md:text-lg">
            証人2名分の署名代行料金です。追加費用はかかりません。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* 通常プラン */}
          <div className="bg-white border-2 border-navy rounded-lg overflow-hidden">
            <div className="bg-navy text-white text-center py-4">
              <h3 className="text-lg font-bold">通常プラン</h3>
              <p className="text-gray-300 text-sm mt-1">
                平日（水曜定休） 10:00〜16:00
              </p>
            </div>
            <div className="p-6 text-center">
              <p className="text-navy text-4xl font-bold mb-1">
                8,800
                <span className="text-lg font-normal">円</span>
              </p>
              <p className="text-gray-text text-sm mb-6">税込／証人2名分</p>
              <ul className="text-left space-y-3 text-sm text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  婚姻届・離婚届・養子縁組届に対応
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  証人二人分の署名
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  来所後 最短3分で完了
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  届出に関するご相談も対応
                </li>
              </ul>
              <a
                href="#contact"
                className="block mt-6 bg-navy text-white font-bold py-3 rounded-lg hover:bg-navy-light transition-colors"
              >
                このプランで予約する
              </a>
            </div>
          </div>

          {/* 特急・時間外プラン */}
          <div className="bg-white border-2 border-gold rounded-lg overflow-hidden">
            <div className="bg-gold text-white text-center py-4">
              <h3 className="text-lg font-bold">特急・時間外プラン</h3>
              <p className="text-white/80 text-sm mt-1">
                夜間・土日祝・お急ぎの方
              </p>
            </div>
            <div className="p-6 text-center">
              <p className="text-navy text-4xl font-bold mb-1">
                17,600
                <span className="text-lg font-normal">円</span>
              </p>
              <p className="text-gray-text text-sm mb-6">税込／証人2名分</p>
              <ul className="text-left space-y-3 text-sm text-gray-text">
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  通常プランの全内容に対応
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  平日夜間・土日祝日も対応
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  お急ぎの方もスピード対応
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5 shrink-0">&#10003;</span>
                  届出に関するご相談も対応
                </li>
              </ul>
              <a
                href="#contact"
                className="block mt-6 bg-gold text-white font-bold py-3 rounded-lg hover:bg-gold-light transition-colors"
              >
                このプランで予約する
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-text text-sm">
            ※ 押印は任意ですが、ご希望があれば対応可能です。
          </p>
          <p className="text-gray-text text-sm mt-1">
            ※ お支払いは公式LINEからの事前決済（3日以内）となります。
          </p>
        </div>
      </div>
    </section>
  );
}
