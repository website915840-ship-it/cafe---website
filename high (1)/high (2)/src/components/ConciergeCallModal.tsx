import { FormEvent, useState } from 'react';
import { CheckCircle2, PhoneCall, Send, X } from 'lucide-react';

interface ConciergeCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConciergeCallModal({ isOpen, onClose }: ConciergeCallModalProps) {
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Same-Evening Table Request');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setPhone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#242629] border border-[#C6A46A]/35 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#17191B] border-b border-[#C6A46A]/20 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C6A46A]">
              Direct Concierge Desk
            </p>
            <h2 id="concierge-modal-title" className="font-serif text-xl text-[#F2EDE4]">
              Level 52 Front Desk
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Close concierge dialog"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#A9A29A] hover:text-[#F2EDE4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <div className="w-12 h-12 rounded-full bg-[#C6A46A]/15 flex items-center justify-center text-[#C6A46A]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#F2EDE4]">
                Concierge Callback Scheduled
              </h3>
              <p className="text-sm text-[#A9A29A] leading-relaxed">
                Our maître d&apos; will reach out to{' '}
                <span className="text-[#F2EDE4] font-medium tabular-nums">
                  {phone}
                </span>{' '}
                within 10 minutes regarding{' '}
                <span className="text-[#C6A46A]">{topic}</span>.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#C6A46A] text-[#17191B] text-xs font-semibold tracking-widest uppercase cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="p-3.5 rounded-xl bg-[#1D1F22] border border-[#C6A46A]/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-[#C6A46A] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#F2EDE4]">
                      Direct Line · Sky Tower Reception
                    </p>
                    <p className="text-xs text-[#A9A29A] tabular-nums">
                      +852 2888 9900 · Daily 08:00 – 01:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="concierge-topic"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                >
                  Assistance Needed
                </label>
                <select
                  id="concierge-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg bg-[#1A1C1E] border border-[#C6A46A]/30 px-3.5 py-3 text-sm text-[#F2EDE4] focus:outline-none focus:border-[#C6A46A]"
                >
                  <option value="Same-Evening Table Request">
                    Same-Evening Table Request
                  </option>
                  <option value="Valet & Express Lift Assistance">
                    Valet &amp; Express Lift Assistance
                  </option>
                  <option value="Sommelier & Cellar Pre-Order">
                    Sommelier &amp; Cellar Pre-Order
                  </option>
                  <option value="Private Dining Inquiry">
                    Private Dining Inquiry
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="concierge-phone"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#CAC6BD]"
                >
                  Request Immediate Callback
                </label>
                <input
                  id="concierge-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98200 12345"
                  className="w-full rounded-lg bg-[#1A1C1E] border border-[#C6A46A]/30 px-3.5 py-3 text-sm text-[#F2EDE4] placeholder:text-[#A9A29A]/70 focus:outline-none focus:border-[#C6A46A]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 px-5 rounded-lg bg-[#C6A46A] hover:bg-[#d6b67d] text-[#17191B] text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request Concierge Callback</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
