import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ExternalLink,
  FileBadge,
  FileText,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'

/**
 * Fullscreen certificate viewer modal/lightbox.
 * - Provides Close button (and ESC).
 * - "View Certificate" opens the full image in a new tab when an image exists.
 * - "Open Original PDF" appears ONLY if `certificate.pdfUrl` is provided.
 * - "Verify Certificate" appears ONLY if `certificate.verifyUrl` is provided.
 */
export function CertificateLightbox({ certificate, onClose }) {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    setZoomed(false)
    if (!certificate) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [certificate, onClose])

  const org = certificate?.organization || certificate?.issuer || ''
  const desc = certificate?.description || certificate?.note || ''
  const dateLabel = certificate?.date || certificate?.year || ''

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/92 p-4 backdrop-blur-xl md:p-7"
          onClick={onClose}
        >
          {/* Header & actions */}
          <div
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h3
                id="cert-viewer-title"
                className="truncate text-base font-medium text-[#f4f1ea] md:text-lg"
              >
                {certificate.title}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9aa2b1]">
                {org}
                {dateLabel ? ` · ${dateLabel}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {certificate.image ? (
                <>
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/15 bg-[#0e1219] text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>

                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/16 bg-[#0e1219] px-3.5 py-2 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/50"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </>
              ) : null}

              {certificate.pdfUrl ? (
                <a
                  href={certificate.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#6ea8fe]/40 bg-[#6ea8fe]/10 px-3.5 py-2 text-xs font-medium text-[#dce8ff] transition-colors hover:bg-[#6ea8fe]/20"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>
              ) : null}

              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#38e1ff]/45 bg-[#38e1ff]/12 px-3.5 py-2 text-xs font-medium text-[#dff6fb] transition-colors hover:bg-[#38e1ff]/22"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verify Certificate</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/15 bg-[#0e1219] text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Preview surface */}
          <div
            className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-auto rounded-2xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-4 md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {certificate.image ? (
              <img
                src={certificate.image}
                alt={certificate.title}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[74vh] w-auto rounded-lg object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />
            ) : (
              <div className="max-w-lg text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f4f1ea]/12 bg-[#12161f] text-[#38e1ff]">
                  <FileBadge className="h-7 w-7" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38e1ff]">
                  Upcoming Upload
                </p>
                <h4 className="mt-2 text-lg font-medium text-[#f4f1ea]">{certificate.title}</h4>
                {desc ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#9aa2b1]">{desc}</p>
                ) : null}
                {certificate.verifyUrl ? (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#38e1ff]/45 bg-[#38e1ff]/12 px-5 py-2 text-xs font-medium text-[#dff6fb] hover:bg-[#38e1ff]/22"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verify Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            )}
          </div>

          {desc && certificate.image ? (
            <p
              className="mx-auto mt-3 max-w-4xl text-center text-xs leading-relaxed text-[#9aa2b1]"
              onClick={(e) => e.stopPropagation()}
            >
              {desc}
            </p>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
