"use client";

import { useState } from "react";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-medium">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-navy font-bold text-base md:text-lg pr-4">
          Q. {question}
        </span>
        <span className="text-navy shrink-0">
          <svg
            className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className="pb-5">
          <p className="text-gray-text text-sm md:text-base leading-relaxed pl-4 border-l-2 border-gold">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const faqs = [
    {
      question: "証人は本当に誰でもいいのですか？",
      answer:
        "法律上、証人は18歳以上の成人であれば、届出の当事者以外の方ならどなたでもなることができます。親族・友人に限らず、行政書士のような第三者でも問題ありません。当事務所では原則として有資格者が署名にあたりますので、法的にも安心です。",
    },
    {
      question: "1人だけで行っても大丈夫ですか？",
      answer:
        "はい、お1人でのご来所も可能です。その場合は、記入済みの届出書、来所される方の本人確認書類（写真付き）、来られない方の本人確認書類の写しをお持ちください。必要に応じて、来られない方にお電話で意思確認をさせていただく場合がございます。",
    },
    {
      question: "プライバシーは守られますか？",
      answer:
        "行政書士には法律で守秘義務が課されています。届出の内容はもちろん、ご来所いただいた事実そのものも外部に漏れることは一切ありません。離婚届や養子縁組届など、デリケートな内容であっても安心してご依頼ください。",
    },
    {
      question: "対応できる届出の種類は？",
      answer:
        "婚姻届、協議離婚届、養子縁組届（普通養子・特別養子）など、証人が必要な届出に幅広く対応しています。対応可能かご不安な場合は、お気軽に公式LINEからお問い合わせください。",
    },
    {
      question: "押印は必要ですか？",
      answer:
        "現在、届出書への押印は法律上任意となっています。押印なしでも届出は受理されますが、ご希望があれば押印にも対応いたします。",
    },
    {
      question: "予約なしでも対応してもらえますか？",
      answer:
        "証人の手配がございますので、事前に公式LINEからのご予約をお願いしております。予約後、3日以内に事前決済をしていただくことで予約確定となります。",
    },
    {
      question: "駐車場はありますか？",
      answer:
        "はい、事務所に駐車場をご用意しております。お車でお気軽にお越しください。",
    },
  ];

  return (
    <section id="faq" className="bg-gray-light py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
            よくある質問
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-lg p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
