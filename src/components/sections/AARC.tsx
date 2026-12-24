import { SectionHead } from '@/components/ui/kit';

// ─── Data ────────────────────────────────────────────────────────────────────

interface Member {
  name: string;
  role: string;
  org: string;
}

interface Pillar {
  num: string;
  title: string;
  members: Member[];
}

const pillars: Pillar[] = [
  {
    num: '01',
    title: 'Leadership Office & Secretariat',
    members: [
      { name: 'Dr. Rahul Kumar Rai', role: 'Director & Consortium Lead', org: 'Edify Genesis Inc. Japan' },
      { name: 'Mrs. Fujiwara', role: 'Executive Liaison, Corporate Relations & Partnerships', org: 'Edify Genesis Inc. Japan' },
    ],
  },
  {
    num: '02',
    title: 'Partner Leadership Council',
    members: [
      { name: 'Dr. Sachin Chaudhary', role: 'Partner Representative', org: 'CEO, Reagvis Lab India' },
      { name: 'Dr. Durgesh Ametha', role: 'Partner Representative', org: 'CTO, Simheatel Pvt. Ltd. India' },
      { name: 'Dr. Durgesh Ametha', role: 'Partner Representative', org: 'CTO, Deep Algo India' },
    ],
  },
  {
    num: '03',
    title: 'Research & Strategic Advisory Council',
    members: [
      { name: 'Dr. Praful Hambarde', role: 'Academic Advisor', org: 'Asst. Professor, IIT Mandi' },
      { name: 'Shri Akshat Jain', role: 'Strategic Research Advisor', org: 'Scientist C, ADA-DRDO' },
      { name: 'Dr. Amit Shukla', role: 'Academic Advisor', org: 'Chairperson CAIR, IIT Mandi' },
      { name: 'Shri Devesh Kumar', role: 'Strategic Research Advisor', org: 'Senior Scientist E, ADA-DRDO' },
    ],
  },
];

// ─── Main Section ─────────────────────────────────────────────────────────────

const AARC = () => {
  return (
    <section className="overflow-hidden bg-white">
      <header
        className="relative overflow-hidden bg-gradient-to-r from-sky to-[#eef5f9]"
        style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - clamp(24px,4.5vw,72px)),0 100%)" }}
      >
        <div aria-hidden className="absolute left-1/2 top-[-24vw] h-[62vw] w-[62vw] -translate-x-1/2 rounded-full bg-white/60" />
        <div className="wrap rise relative flex flex-col items-center gap-4 pb-24 pt-14 sm:pb-36 sm:pt-20">
          {/* Globe + AARC + Map row */}
          <div className="flex items-center justify-center gap-0">
            {/* Globe icon */}
            <svg
              viewBox="0 0 100 100"
              className="w-[45px] h-[45px] sm:w-[75px] sm:h-[75px] lg:w-[110px] lg:h-[110px] shrink-0"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="50" cy="50" r="44" stroke="#7f7f7f" strokeWidth="3" />
              <ellipse cx="50" cy="50" rx="22" ry="44" stroke="#7f7f7f" strokeWidth="2.5" />
              <line x1="6" y1="50" x2="94" y2="50" stroke="#7f7f7f" strokeWidth="2.5" />
              <ellipse cx="50" cy="30" rx="36" ry="8" stroke="#7f7f7f" strokeWidth="2" />
              <ellipse cx="50" cy="70" rx="36" ry="8" stroke="#7f7f7f" strokeWidth="2" />
              <line x1="50" y1="6" x2="50" y2="94" stroke="#7f7f7f" strokeWidth="2.5" />
            </svg>

            {/* AARC text */}
            <div className="overflow-hidden shrink-0">
              <h2
                className="text-[56px] sm:text-[96px] lg:text-[130px] xl:text-[150px] font-bold tracking-[-0.03em] leading-none select-none"
                style={{ fontFamily: "'ITC Busorama Std', 'Busorama', sans-serif", color: '#7f7f7f' }}
              >
                AARC
              </h2>
            </div>

            {/* Map image — side by side */}
            <img
              src="/aarclogo.png"
              alt="India-Japan Map"
              className="w-[70px] sm:w-[120px] lg:w-[170px] xl:w-[200px] h-auto object-contain shrink-0 -ml-2 sm:-ml-4 lg:-ml-6"
            />
          </div>
          <div className="text-center font-bold leading-snug">
            <p className="text-[17px] sm:text-[24px]">Applied AI Research Consortium</p>
            <p className="mt-1 text-[15px] text-body sm:text-[20px]">応用AI研究コンソーシアム</p>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-8 pb-20 pt-12 sm:pb-28 lg:grid-cols-[3fr_9fr] lg:gap-16">
        <h3 className="t-title">概要</h3>
        <div className="border-t border-navy pt-8">
          <p className="text-base leading-[2.1] sm:text-lg sm:leading-[2.05]">
            AARC（Applied AI Research Consortium）は、産界・学術界・戦略研究分野の知見を結集し、共通のイノベーション基盤のもとで新たな価値創出を目指す、国際連携型の協働プラットフォームです。Edify Genesis Inc. Japanの主導により設立されたAARCは、組織と専門家の有機的な連携を促進し、有望なアイデア、製品、技術イニシアチブを、より深い洞察、より広い連携、そして実践的な方向性によってさらに発展させることを目的としています。
          </p>
          <p className="t-lead mt-7">
            またAARCは、インド、日本、そしてより広い国際的エコシステムの間に、双方向のイノベーション導線を構築することを目指しています。これにより、インドで創出されたイノベーションを日本およびグローバル市場へより効果的に展開できると同時に、日本その他の国際的な環境から生まれるソリューションや取り組みについても、インド市場における連携、導入、展開の機会に向けて、適切に適応・位置づけ・支援することが可能となります。
          </p>
          <p className="t-lead mt-7">
            AARCは、能力、ビジョン、そして信頼に基づく協働が一つの基盤の上で結びつくとき、より強いイノベーションが生まれるという考えのもとに運営されています。この枠組みにおいて、参加組織はそれぞれの製品としての独自性と所有権を維持しながら、共同の専門知見、国際的な市場接点、そして協創によるイノベーションの価値を享受します。
          </p>
        </div>
      </div>

      <div className="bg-navy text-white">
        <div className="wrap grid gap-6 py-16 sm:py-24 lg:grid-cols-[3fr_9fr] lg:gap-16">
          <p className="text-[15px] font-bold text-[#f0cf7a]">ミッション</p>
          <p className="text-[19px] font-bold leading-[1.95] sm:text-[26px]" style={{ wordBreak: "auto-phrase" }}>「インドと日本の間に、応用AIイノベーションの持続可能な架け橋を構築し、 国際的な研究連携、産業協力、そして戦略的な知識交流を促進する。」</p>
        </div>
      </div>

      <div className="bg-mist py-20 sm:py-28">
        <div className="wrap">
          <SectionHead
            title="ガバナンス体制"
            sub="AARCは、統括的なリーダーシップ、パートナー間の連携、そして専門的助言を支える三層構造のガバナンス体制を採用しています。この形式は、主幹コーディネーターが事務局を通じて活動し、運営委員会（パートナー機関）および諮問委員会によって支えられるという、国際コンソーシアムにおける一般的な運営慣行に準拠しています。"
          />
          <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-3 lg:gap-7">
            {pillars.map((p) => (
              <article key={p.num} className="card p-7 sm:p-9">
                <span className="text-[28px] font-bold leading-none text-gold">{p.num}</span>
                <h4 className="mt-4 text-lg font-bold leading-[1.5] sm:min-h-[54px]">{p.title}</h4>
                <ul className="mt-6 border-t border-navy">
                  {p.members.map((m, i) => (
                    <li key={i} className="border-b border-line py-4 last:border-0 last:pb-0">
                      <p className="text-base font-bold">{m.name}</p>
                      <p className="mt-1 text-[14px] font-medium leading-[1.6] text-brand">{m.role}</p>
                      <p className="mt-0.5 text-[14px] leading-[1.6] text-body">{m.org}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AARC;
