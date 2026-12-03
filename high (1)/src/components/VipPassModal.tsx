import { CheckCircle2, KeyRound, ShieldCheck, X } from 'lucide-react';

interface VipPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdded: boolean;
  onToggleAdd: () => void;
}

export function VipPassModal({
  isOpen,
  onClose,
  isAdded,
  onToggleAdd,
}: VipPassModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vip-pass-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#242629] border border-[#C6A46A]/35 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#17191B] border-b border-[#C6A46A]/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C6A46A]">
              Sky Tower · Express Lift 04
            </p>
            <h2 id="vip-pass-title" className="font-serif text-xl text-[#F2EDE4]">
              Level 52 Priority Pass
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close VIP pass"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A9A29A] hover:text-[#F2EDE4] hover:bg-[#242629] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="rounded-xl bg-gradient-to-br from-[#1D1F22] to-[#101112] border border-[#C6A46A]/30 p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-serif text-lg tracking-[0.2em] text-[#C6A46A]">
                  VELORA
                </span>
                <p className="text-xs text-[#A9A29A] mt-0.5">
                  Penthouse Terrace &amp; Dining Room
                </p>
              </div>
              <span className="text-xs font-medium text-[#F2EDE4] tabular-nums">
                PASS #VLR-5209
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#C6A46A]/15 text-xs">
              <div>
                <span className="text-[#A9A29A] block">Access Tier</span>
                <span className="text-[#F2EDE4] font-medium">
                  Priority Valet &amp; Lift
                </span>
              </div>
              <div>
                <span className="text-[#A9A29A] block">Evening Hours</span>
                <span className="text-[#F2EDE4] font-medium tabular-nums">
                  17:30 – 01:00
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-[#CAC6BD]">
                <KeyRound className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <span>Present pass at Tower One Porte-Cochère</span>
              </div>
              <div
                className="w-12 h-12 rounded-lg bg-[#F2EDE4] p-1.5 grid grid-cols-4 gap-0.5 shrink-0"
                aria-hidden="true"
              >
                {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((cell, idx) => (
                  <span
                    key={idx}
                    className={cell ? 'bg-[#17191B] rounded-[1px]' : 'bg-transparent'}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleAdd}
            className={`w-full min-h-[48px] px-5 py-3 rounded-lg font-semibold text-xs tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              isAdded
                ? 'bg-[#1D1F22] text-[#C6A46A] border border-[#C6A46A]/40'
                : 'bg-[#C6A46A] text-[#17191B] hover:bg-[#d8b87f]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isAdded
                ? 'Wallet Pass Active on Device'
                : 'Activate Apple Wallet Pass'}
            </span>
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-[#A9A29A]">
            <ShieldCheck className="w-4 h-4 text-[#C6A46A]" />
            <span>Valid for express lift access on confirmed evenings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
