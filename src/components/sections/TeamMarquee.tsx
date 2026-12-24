import { useTranslation, Trans } from "react-i18next";
import { SectionHead } from "@/components/ui/kit";

import koheiImg from "@/components/images/web/team-kohei.webp";
import nickImg from "@/components/images/web/team-nick.webp";
import rahulImg from "@/components/images/web/team-rahul.webp";
import shiraishiImg from "@/components/images/web/team-shiraishi.webp";
import takakoImg from "@/components/images/web/takako.webp";
import reshuImg from "@/components/images/web/team-reshu.webp";
import prafulImg from "@/components/images/web/team-praful.webp";
import makotoImg from "@/components/images/web/team-makoto.webp";

interface TeamMember {
  name: string;
  role: string;
  initials: string;
  image?: string;
}

function Person({ member }: { member: TeamMember }) {
  return (
    <li className="flex flex-col items-center text-center">
      <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-sky sm:h-36 sm:w-36 lg:h-32 lg:w-32 xl:h-36 xl:w-36">
        {member.image ? (
          <img loading="lazy" decoding="async" src={member.image} alt={member.name} className="h-full w-full object-cover object-top" />
        ) : (
          <span className="select-none text-2xl font-bold text-navy sm:text-[34px]">{member.initials}</span>
        )}
      </div>
      <p className="mt-4 text-[15px] font-bold leading-snug sm:text-base">{member.name}</p>
      <p className="mt-1.5 text-[13px] leading-[1.6] text-body">{member.role}</p>
    </li>
  );
}

function People({ members }: { members: TeamMember[] }) {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-14 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-6">
      {members.map((member, i) => <Person key={`${member.initials}-${i}`} member={member} />)}
    </ul>
  );
}

export default function TeamMarquee() {
  const { t } = useTranslation();

  const leadershipImages: Record<string, string | undefined> = {
    ky: koheiImg,
    nn: nickImg,
    ts: shiraishiImg,
    rr: rahulImg,
    tf: takakoImg,
    rb: reshuImg,
  };

  const leadershipKeys = ["ky", "nn", "tm", "sm", "ts", "rr", "yy", "ks", "ka", "aa", "tf", "rb", "ym", "ky2", "mn", "mo", "tk", "km", "ni"];
  const leadershipTeam: TeamMember[] = leadershipKeys.map((key) => ({
    name: t(`teamSection.leadership.${key}.name`),
    role: t(`teamSection.leadership.${key}.role`),
    initials: t(`teamSection.leadership.${key}.initials`),
    image: leadershipImages[key],
  }));

  const mentorImages: Record<string, string | undefined> = {
    ph: prafulImg,
    mo2: makotoImg,
  };

  const mentorKeys = ["ph", "mo2", "ko", "ue", "ma"];
  const mentors: TeamMember[] = mentorKeys.map((key) => ({
    name: t(`teamSection.mentors.${key}.name`),
    role: t(`teamSection.mentors.${key}.role`),
    initials: t(`teamSection.mentors.${key}.initials`),
    image: mentorImages[key],
  }));

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow={t('teamSection.eyebrow')}
          title={<Trans i18nKey="teamSection.leadershipTitle" components={{ 1: <span className="accent" /> }} />}
        />
        <People members={leadershipTeam} />

        <div className="mt-20 border-t border-line pt-16 sm:mt-28 sm:pt-20">
          <SectionHead title={<Trans i18nKey="teamSection.mentorsTitle" components={{ 1: <span className="accent" /> }} />} />
          <People members={mentors} />
        </div>
      </div>
    </section>
  );
}
