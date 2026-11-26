import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/libraryData';
import { WordRevealHeading } from './WordRevealHeading';

interface TeamSectionProps {
  onContactStaff: (staffName: string) => void;
}

export function TeamSection({ onContactStaff }: TeamSectionProps) {
  return (
    <section id="team" className="py-16 sm:py-20 bg-[#F5F6F7] border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4AA570] mb-2">
            Tim Pengelola
          </p>
          <WordRevealHeading
            as="h2"
            text="Pustakawan & Pengelola Layanan Perpustakaan"
            className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight"
          />
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Tim perpustakaan SMK Muhammadiyah Ngawen siap membantu pencarian referensi belajar,
            pencatatan peminjaman, hingga pendampingan literasi siswa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#4AA570]/12 text-[#3A8A5B] font-display font-bold text-base flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-base text-slate-900 leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#4AA570] mt-0.5">{member.role}</p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500 font-medium">{member.division}</p>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <i className="ri-time-line text-[#4AA570] text-sm shrink-0" aria-hidden="true" />
                  <span>{member.schedule}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onContactStaff(member.name)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:border-[#4AA570] hover:bg-emerald-50/60 text-xs font-semibold text-slate-700 hover:text-[#3A8A5B] transition-colors cursor-pointer"
                >
                  <i className="ri-mail-line text-sm" aria-hidden="true" />
                  <span>Hubungi Petugas</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
