export default function Problems() {
  const problems = [
    {
      text: "婚姻届を出したいけど、証人を頼める人がいない…",
    },
    {
      text: "離婚届の証人、知り合いには絶対に頼めない…",
    },
    {
      text: "養子縁組の手続き、誰にも知られたくない…",
    },
    {
      text: "急いで届出を出したいのに、証人が見つからない…",
    },
    {
      text: "証人って誰でもいいの？法的に問題ない人に頼みたい…",
    },
    {
      text: "ネットで頼むのは不安。信頼できる人にお願いしたい…",
    },
  ];

  return (
    <section className="bg-gray-light py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            こんなお悩みありませんか？
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto">
          <ul className="space-y-4">
            {problems.map((problem, index) => (
              <li
                key={index}
                className="flex items-start gap-3 bg-white p-4 rounded-lg"
              >
                <span className="text-navy mt-0.5 shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                <span className="text-gray-text text-base md:text-lg">
                  {problem.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="text-center mt-10">
            <p className="text-navy font-bold text-lg md:text-xl">
              そのお悩み、
              <span className="text-gold">ねこのて行政書士事務所</span>
              が解決します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
