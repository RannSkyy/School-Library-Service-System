import { useState } from 'react';
import { motion } from 'motion/react';
import { LIBRARY_PROFILE } from '../data/libraryData';
import { NavSectionId, ServiceModalType } from '../types/library';
import { WordRevealHeading } from './WordRevealHeading';

interface ProfileSectionProps {
  onOpenService: (service: Exclude<ServiceModalType, null>) => void;
  onNavigate: (section: NavSectionId) => void;
}

type ProfileTab = 'visi-misi' | 'jam-layanan' | 'tata-tertib';

export function ProfileSection({ onOpenService, onNavigate }: ProfileSectionProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('visi-misi');

  return (
    <section id="profil" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4AA570] mb-2">
              Profil Perpustakaan
            </p>
            <WordRevealHeading
              as="h2"
              text="Pusat Literasi & Sumber Belajar SMK Muhammadiyah Ngawen"
              className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight"
            />
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Mendukung kegiatan belajar mengajar seluruh kompetensi keahlian dengan koleksi buku
              kejuruan, referensi umum, serta sistem sirkulasi yang tertib dan mudah diakses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenService('baca')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-search-line text-base" aria-hidden="true" />
              <span>Jelajahi Katalog</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-[#4AA570] text-slate-700 hover:text-[#4AA570] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-chat-3-line text-base" aria-hidden="true" />
              <span>Ajukan Usulan Buku</span>
            </button>
          </div>
        </div>

        {/* Collection Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10">
          {LIBRARY_PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-xl bg-[#F5F6F7] border border-slate-200/70 p-5"
            >
              <div className="w-9 h-9 rounded-lg bg-[#4AA570]/12 text-[#4AA570] flex items-center justify-center mb-3">
                <i className={`${stat.icon} text-lg`} aria-hidden="true" />
              </div>
              <p className="font-display font-bold text-2xl text-slate-900 tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Profile Tabs */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Informasi Profil Perpustakaan"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F6F7] rounded-xl border border-slate-200/70"
          >
            {(
              [
                { id: 'visi-misi', label: 'Visi & Misi', icon: 'ri-compass-3-line' },
                { id: 'jam-layanan', label: 'Jam Layanan', icon: 'ri-time-line' },
                { id: 'tata-tertib', label: 'Tata Tertib', icon: 'ri-file-list-3-line' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-[#4AA570] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <i className={tab.icon} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            {activeTab === 'visi-misi' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="lg:col-span-5 rounded-2xl bg-[#F5F6F7] border border-slate-200/70 p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2.5 text-[#4AA570] font-semibold text-sm mb-3">
                    <i className="ri-focus-2-line text-lg" aria-hidden="true" />
                    <span>Visi Perpustakaan</span>
                  </div>
                  <p className="text-slate-800 text-base sm:text-lg font-medium leading-relaxed">
                    {LIBRARY_PROFILE.vision}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                  className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2.5 text-[#4AA570] font-semibold text-sm mb-4">
                    <i className="ri-flag-2-line text-lg" aria-hidden="true" />
                    <span>Misi Pelayanan</span>
                  </div>
                  <ol className="space-y-3.5">
                    {LIBRARY_PROFILE.missions.map((mission, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                        <span className="w-6 h-6 rounded-md bg-[#4AA570]/12 text-[#4AA570] font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed">{mission}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </div>
            )}

            {activeTab === 'jam-layanan' && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
              >
                {LIBRARY_PROFILE.hours.map((slot) => (
                  <div
                    key={slot.day}
                    className="rounded-2xl bg-[#F5F6F7] border border-slate-200/70 p-6"
                  >
                    <p className="text-sm font-semibold text-[#4AA570]">{slot.day}</p>
                    <p className="mt-2 font-display font-bold text-xl text-slate-900 tabular-nums">
                      {slot.time}
                    </p>
                    <p className="mt-2 text-sm text-slate-600">{slot.note}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'tata-tertib' && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-[#F5F6F7] border border-slate-200/70 p-6 sm:p-7"
              >
                <h3 className="font-display font-bold text-lg text-slate-900 mb-4">
                  Ketentuan Pengunjung & Peminjaman
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {LIBRARY_PROFILE.rules.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-200/70 text-sm text-slate-700"
                    >
                      <i
                        className="ri-checkbox-circle-line text-[#4AA570] text-lg shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{rule}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
