export default function Footer() {
  return (
    <footer className="bg-navy-dark py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-white font-bold text-lg mb-2">
              ねこのて行政書士事務所
            </p>
            <p className="text-gray-400 text-sm">
              〒435-0053 静岡県浜松市中央区上新屋町237-3
            </p>
            <p className="text-gray-400 text-sm mt-1">
              営業時間：平日（水曜定休） 10:00〜16:00（時間外は要予約）
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <nav className="flex gap-4 text-sm text-gray-400">
              <a href="#features" className="hover:text-white transition-colors">
                サービスの特徴
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                料金
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                よくある質問
              </a>
              <a href="#access" className="hover:text-white transition-colors">
                アクセス
              </a>
            </nav>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} ねこのて行政書士事務所 All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
