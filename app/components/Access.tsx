import Image from "next/image";

export default function Access() {
  return (
    <section id="access" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            事務所概要・アクセス
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 事務所情報 */}
          <div>
            {/* 事務所外観写真 */}
            <div className="relative h-48 md:h-56 rounded-lg overflow-hidden mb-6">
              <Image
                src="/zimusho.jpg"
                alt="ねこのて行政書士事務所 外観"
                fill
                className="object-cover"
              />
            </div>

            <div className="border border-gray-medium rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["事務所名", "ねこのて行政書士事務所"],
                    ["所在地", "〒435-0053\n静岡県浜松市中央区上新屋町237-3"],
                    ["対応エリア", "浜松市中央区上新屋町から半径10km圏内\n（対面での手続きが必要なため）"],
                    ["営業時間", "平日（水曜定休） 10:00〜16:00\n（時間外は特急プランで対応）"],
                    ["定休日", "水曜日"],
                    ["電話番号", "050-1808-1115"],
                    ["駐車場", "あり"],
                    ["ご予約", "公式LINEから受付"],
                  ].map(([label, value], index) => (
                    <tr
                      key={index}
                      className={
                        index % 2 === 0 ? "bg-white" : "bg-gray-light"
                      }
                    >
                      <th className="py-3 px-4 text-left text-navy font-bold w-1/3 align-top">
                        {label}
                      </th>
                      <td className="py-3 px-4 text-gray-text whitespace-pre-line">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 周辺スポット */}
            <div className="mt-6 bg-gray-light rounded-lg p-5">
              <h3 className="text-navy font-bold text-sm mb-3">
                周辺のおすすめスポット
              </h3>
              <p className="text-gray-text text-sm leading-relaxed">
                事務所周辺には美味しいカレー屋さんやケーキ屋さんもあります。
                手続き前後のちょっとした寄り道にもおすすめです。
                お気軽にスタッフにお尋ねください。
              </p>
            </div>

            {/* 猫について */}
            <div className="mt-4 bg-gray-light rounded-lg p-5">
              <h3 className="text-navy font-bold text-sm mb-3">
                事務所の看板猫
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="/tasuke.jpg"
                    alt="看板猫の太助"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-navy/70 text-white text-xs text-center py-1">
                    太助
                  </div>
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="/yuki.jpg"
                    alt="看板猫のゆき"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-navy/70 text-white text-xs text-center py-1">
                    ゆき
                  </div>
                </div>
              </div>
              <p className="text-gray-text text-sm leading-relaxed">
                当事務所には保護猫の「太助」と「ゆき」がいます。
                お手続きの合間にほっと一息、猫たちとのふれあいもお楽しみいただけます。
                ※猫アレルギーの方は事前にお知らせください。
              </p>
            </div>
          </div>

          {/* Google Maps */}
          <div>
            <div className="aspect-square lg:aspect-auto lg:h-full min-h-[300px] bg-gray-light rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=静岡県浜松市中央区上新屋町237-3&output=embed&hl=ja"
                className="w-full h-full min-h-[300px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ねこのて行政書士事務所 所在地"
              />
            </div>
            <p className="text-xs text-gray-text mt-2 text-center">
              ※ お車でお越しの際は駐車場をご利用いただけます。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
