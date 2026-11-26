import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ContactFormData, ContactFormErrors } from '../types/library';
import { validateContactForm } from '../utils/libraryLogic';
import { WordRevealHeading } from './WordRevealHeading';

interface ContactSectionProps {
  prefillMessage?: string;
}

export function ContactSection({ prefillMessage = '' }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    emailOrNis: '',
    category: 'Informasi Layanan',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    category: string;
    ticketCode: string;
  } | null>(null);

  useEffect(() => {
    if (prefillMessage) {
      setFormData((prev) => ({
        ...prev,
        message: prefillMessage,
      }));
      setSubmittedRecord(null);
    }
  }, [prefillMessage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const ticketCode = `MSG-${Math.floor(10000 + Math.random() * 90000)}`;
      setSubmittedRecord({
        name: formData.name.trim(),
        category: formData.category,
        ticketCode,
      });
      setFormData({
        name: '',
        emailOrNis: '',
        category: 'Informasi Layanan',
        message: '',
      });
      setErrors({});
      setIsSubmitting(false);
    }, 350);
  };

  return (
    <section id="kontak" className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Library Contact Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4AA570] mb-2">
              Kontak & Bantuan
            </p>
            <WordRevealHeading
              as="h2"
              text="Hubungi Layanan Perpustakaan SMK Muhammadiyah Ngawen"
              className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight"
            />
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Sampaikan pertanyaan seputar ketersediaan koleksi, usulan pengadaan buku jurusan, atau
              kendala peminjaman langsung kepada petugas kami.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F5F6F7] border border-slate-200/70">
                <span className="w-10 h-10 rounded-lg bg-[#4AA570]/12 text-[#4AA570] flex items-center justify-center shrink-0">
                  <i className="ri-map-pin-2-line text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Alamat Perpustakaan</h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Gedung Perpustakaan Lt. 1, SMK Muhammadiyah Ngawen, Kab. Gunungkidul, D.I. Yogyakarta
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F5F6F7] border border-slate-200/70">
                <span className="w-10 h-10 rounded-lg bg-[#4AA570]/12 text-[#4AA570] flex items-center justify-center shrink-0">
                  <i className="ri-mail-open-line text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Email Resmi</h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    perpustakaan@smkmuhngawen.sch.id
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F5F6F7] border border-slate-200/70">
                <span className="w-10 h-10 rounded-lg bg-[#4AA570]/12 text-[#4AA570] flex items-center justify-center shrink-0">
                  <i className="ri-customer-service-2-line text-lg" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Layanan Meja Sirkulasi</h3>
                  <p className="mt-0.5 text-sm text-slate-600 tabular-nums">
                    Senin – Jumat (07.30 – 15.30 WIB) · Sabtu (08.00 – 12.00 WIB)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F5F6F7] rounded-2xl border border-slate-200/80 p-6 sm:p-8"
          >
            <h3 className="font-display font-bold text-xl text-slate-900">
              Formulir Pesan & Usulan Buku
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Lengkapi data di bawah ini untuk mengirim pesan ke petugas perpustakaan.
            </p>

            {submittedRecord && (
              <div
                role="status"
                className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3"
              >
                <i
                  className="ri-checkbox-circle-fill text-[#4AA570] text-xl shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex-1 text-sm">
                  <p className="font-semibold text-emerald-950">
                    Pesan berhasil dikirim ({submittedRecord.ticketCode})
                  </p>
                  <p className="mt-0.5 text-emerald-800">
                    Terima kasih, {submittedRecord.name}. Pesan kategori{' '}
                    <span className="font-medium">{submittedRecord.category}</span> telah diterima
                    oleh tim Perpustakaan SMK Muhammadiyah Ngawen.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  aria-label="Tutup notifikasi sukses"
                  className="text-emerald-700 hover:text-emerald-950 p-1 cursor-pointer"
                >
                  <i className="ri-close-line text-lg" aria-hidden="true" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Contoh: Andi Pratama"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4AA570]/30 transition-colors ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#4AA570]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <i className="ri-error-warning-line" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email-nis"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Email atau NIS
                  </label>
                  <input
                    id="contact-email-nis"
                    type="text"
                    value={formData.emailOrNis}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, emailOrNis: e.target.value }));
                      if (errors.emailOrNis)
                        setErrors((prev) => ({ ...prev, emailOrNis: undefined }));
                    }}
                    placeholder="nama@email.com atau 20240112"
                    aria-invalid={Boolean(errors.emailOrNis)}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4AA570]/30 transition-colors ${
                      errors.emailOrNis
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#4AA570]'
                    }`}
                  />
                  {errors.emailOrNis && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <i className="ri-error-warning-line" aria-hidden="true" />
                      <span>{errors.emailOrNis}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Kategori Layanan
                </label>
                <select
                  id="contact-category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value as ContactFormData['category'],
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/30"
                >
                  <option value="Informasi Layanan">Informasi Layanan</option>
                  <option value="Usulan Buku Baru">Usulan Buku Baru</option>
                  <option value="Kendala Peminjaman">Kendala Peminjaman</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Pesan atau Aspirasi
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tuliskan pertanyaan, judul buku yang diusulkan, atau kendala layanan..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4AA570]/30 transition-colors resize-y ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-200 focus:border-[#4AA570]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <i className="ri-error-warning-line" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <i className="ri-shield-check-line text-[#4AA570] text-sm" aria-hidden="true" />
                  <span>Ditanggapi pada jam kerja perpustakaan</span>
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-base" aria-hidden="true" />
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-fill text-base" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
