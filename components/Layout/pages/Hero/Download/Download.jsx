"use client";
import {
  BriefcaseBusiness,
  CircleUserRound,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#eef1f5] py-10 px-4">
      <div className="mx-auto w-full max-w-[1100px] bg-[#eef1f5] text-[#374151] shadow-xl">
        <div className="px-8 md:px-12 pt-10 pb-12">
          <header className="mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide text-[#2f3b4f] uppercase">
              Shreya Subedi
            </h1>
            <p className="mt-2 text-xl md:text-2xl font-medium uppercase tracking-wide text-[#4b5563]">
              Mobile App Development
            </p>
            <div className="mt-5 h-[3px] w-full bg-[#34465e]" />
          </header>
          <section className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10">
            <aside className="space-y-14">
              <SidebarBlock title="Contact">
                <div className="space-y-4 text-[15px] text-[#4b5563]">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-black" />
                    <span>9863167277</span>
                  </div>
                  <div className="flex items-start gap-3 break-all">
                    <Mail className="mt-0.5 h-4 w-4 text-black" />
                    <span>shreyasubedi48@gmail.com</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-black" />
                    <span>Manmaiju, Tarkeshwor</span>
                  </div>
                </div>
              </SidebarBlock>
              <SidebarBlock title="Skills">
                <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4b5563]">
                  <li>Problem Solving</li>
                  <li>Creative Thinking</li>
                  <li>Adaptability to Change</li>
                  <li>Fast Learning</li>
                </ul>
              </SidebarBlock>
              <SidebarBlock title="Languages">
                <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#4b5563]">
                  <li>English (Fluent)</li>
                  <li>Nepali (Fluent)</li>
                </ul>
              </SidebarBlock>
            </aside>
            <div className="relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-[1.5px] bg-[#595959]" />
              <div className="space-y-14">
                <TimelineSection
                  icon={<CircleUserRound className="h-5 w-5 text-white" />}
                  title="Profile"
                >
                  <p className="text-[15px] leading-7 text-[#4b5563]">
                    I am an enthusiastic Mobile App Development intern currently
                    gaining experience in building Android applications using
                    Java. I enjoy learning through practice, experimenting with
                    new ideas, and continuously improving my coding and design
                    skills. My goal is to develop high-quality mobile solutions
                    that make everyday life easier for users.
                  </p>
                </TimelineSection>
                <TimelineSection
                  icon={<BriefcaseBusiness className="h-5 w-5 text-white" />}
                  title="Work Experience"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#374151]">
                        Sarvanam software Pvt.Ltd
                      </h3>
                      <p className="text-[16px] text-[#4b5563]">
                        Mobile App Development as Intern
                      </p>
                    </div>
                    <span className="text-[15px] font-medium text-[#6b7280]">
                      2025
                    </span>
                  </div>
                  <ul className="mt-4 list-disc pl-5 space-y-2 text-[15px] leading-7 text-[#4b5563]">
                    <li>
                      Learning and getting familiar with android studio or other
                      development tools and study how to use APIs.
                    </li>
                    <li>
                      Works on small modules or feature of an app and learn to
                      connect app with databases or APIs.
                    </li>
                    <li>
                      Build a mini project and explain a features of it and
                      present your app and get feedback and guidance for
                      improvement.
                    </li>
                    <li>
                      Overall learning and gaining knowledge on programming
                      language used for mobile app development.
                    </li>
                  </ul>
                </TimelineSection>
                <TimelineSection
                  icon={<GraduationCap className="h-5 w-5 text-white" />}
                  title="Education"
                >
                  <div className="space-y-5 text-[#4b5563]">
                    <div>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h3 className="text-[18px] font-bold text-[#374151]">
                          New Summit English Boarding School
                        </h3>
                        <span className="text-[15px] font-medium text-[#6b7280]">
                          2017
                        </span>
                      </div>
                      <ul className="mt-2 list-disc pl-5 text-[15px]">
                        <li>
                          Secondary Education Examination, Bhojpur, Dingla
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h3 className="text-[18px] font-bold text-[#374151]">
                          Gramin Aadarsha Multiple Campus
                        </h3>
                        <span className="text-[15px] font-medium text-[#6b7280]">
                          2017-2019
                        </span>
                      </div>
                      <ul className="mt-2 list-disc pl-5 text-[15px]">
                        <li>School Leaving Certificate, KTM, Nepaltar</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h3 className="text-[18px] font-bold text-[#374151]">
                          Asian School of Management and Technology
                        </h3>
                        <span className="text-[15px] font-medium text-[#6b7280]">
                          2020-Present
                        </span>
                      </div>
                      <ul className="mt-2 list-disc pl-5 text-[15px]">
                        <li>
                          Bachelor in Computer Application (BCA), Gongabu,
                          Kathmandu
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-[18px] font-bold text-[#374151]">
                        Projects Done on Bachelor
                      </h3>
                      <ul className="mt-2 list-disc pl-5 space-y-2 text-[15px] leading-7">
                        <li>
                          Done Project in Beauty Parlour Management System in
                          PHP in 4<sup>th</sup> Semester
                        </li>
                        <li>
                          Done Project in Face attendance Management System in
                          android in 8<sup>th</sup> Semester
                        </li>
                      </ul>
                    </div>
                  </div>
                </TimelineSection>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function SidebarBlock({ title, children }) {
  return (
    <div>
      <h2 className="text-[18px] md:text-[20px] font-extrabold uppercase tracking-[3px] text-[#2f3b4f]">
        {title}
      </h2>
      <div className="mt-2 mb-8 h-[2px] w-[150px] bg-[#2f3b4f]" />
      {children}
    </div>
  );
}

function TimelineSection({ icon, title, children }) {
  return (
    <div className="relative pl-10">
      <div className="absolute left-0 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-black">
        {icon}
      </div>
      <div className="absolute left-[11px] top-8 h-3 w-3 -translate-x-1/2 rounded-full border border-[#595959] bg-[#eef1f5]" />
      <div>
        <h2 className="text-[24px] font-extrabold uppercase tracking-[3px] text-[#2f3b4f]">
          {title}
        </h2>
        <div className="mt-2 mb-5 h-[2px] w-full bg-[#2f3b4f]" />
        {children}
      </div>
    </div>
  );
}