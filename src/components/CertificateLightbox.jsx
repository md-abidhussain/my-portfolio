import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, FileBadge, ShieldCheck, X, ZoomIn, ZoomOut } from 'lucide-react'

/**
 * Fullscreen certificate viewer lightbox.
 * Only displays an external verification badge if `cert.verifyUrl` is supplied.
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
          className="fixed inset-0 z-50 flex flex-col bg-black/92 p-4 backdrop-blur-xl md:p-8"
          onClick={onClose}
        >
          {/* Top toolbar */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 id="cert-viewer-title" className="text-base font-medium text-[#f4f1ea] md:text-lg">
                {certificate.title}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9aa2b1]">
                {certificate.issuer}
                {certificate.date ? ` · ${certificate.date}` : ''}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {certificate.image ? (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f1ea]/15 bg-[#0e1219] text-[#f4f1ea] hover:border-[#38e1ff]/60 cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
              ) : null}

              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-[#38e1ff]/40 bg-[#38e1ff]/10 px-4 py-2 text-xs font-medium text-[#dff6fb] hover:bg-[#38e1ff]/20 sm:inline-flex"
                >
                  <ShieldCheck className="h-3.5 w-3.5" /> Verify Credential
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f1ea]/15 bg-[#0e1219] text-[#f4f1ea] hover:border-[#38e1ff]/60 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center canvas */}
          <div
            className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-auto rounded-2xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-4 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {certificate.image ? (
              <img
                src={certificate.image}
                alt={certificate.title}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-full rounded-lg object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />
            ) : (
              <div className="max-w-lg text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f4f1ea]/12 bg-[#12161f] text-[#38e1ff]">
                  <FileBadge className="h-8 w-8" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38e1ff]">
                  Certificate Image Not Yet Attached
                </p>
                <h4 className="mt-2 text-xl font-medium text-[#f4f1ea]">{certificate.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#9aa2b1]">
                  {certificate.note ||
                    'Add the original certificate scan to src/assets/certificates/ and reference it inside src/data/certificates.js.'}
                </p>
                {certificate.verifyUrl ? (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#38e1ff]/45 bg-[#38e1ff]/12 px-5 py-2 text-xs font-medium text-[#dff6fb] transition-colors hover:bg-[#38e1ff]/22"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Open Official Verification Link</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#9aa2b1]">
                    No external verification URL attached
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
