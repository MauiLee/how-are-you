'use client';

import { type DragEvent, useState } from 'react';
import { Heart, Flower2, Check, Sparkles, MoveRight, Image, X } from 'lucide-react';

export default function Page() {
  const [accepted, setAccepted] = useState(false);
  const [dragOverNo, setDragOverNo] = useState(false);
  const [modalType, setModalType] = useState<'none' | 'good' | 'talk' | 'preview' | 'share'>('none');
  const [moodInput, setMoodInput] = useState('');
  const [acceptLabel, setAcceptLabel] = useState("I'm good");
  const [noLabel, setNoLabel] = useState('Need to talk?');
  const [shareStatus, setShareStatus] = useState<'none' | 'sent' | 'skip'>('none');

  const handleDragStart = (event: DragEvent<HTMLButtonElement>) => {
    event.dataTransfer.setData('text/plain', 'accept');
  };

  const handleDragEnd = () => {
    setDragOverNo(false);
  };

  const handleNoDragOver = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setDragOverNo(true);
  };

  const handleNoDragLeave = () => {
    setDragOverNo(false);
  };

  const handleAcceptClick = () => {
    setModalType('good');
  };

  const handleYesClick = () => {
    setShareStatus('none');
    setModalType('share');
  };

  const handleGoodCancel = () => {
    setModalType('none');
  };

  const handleMoodSubmit = () => {
    setModalType('preview');
  };

  const handleNoDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setDragOverNo(false);
    const type = event.dataTransfer.getData('text/plain');
    if (type === 'accept') {
      setAcceptLabel('I need a minute');
      setNoLabel('Thanks for reaching out');
      setModalType('talk');
    }
  };

  return (
    <main className="relative min-h-screen bg-stone-50 overflow-hidden">
      {/* Ambient decorative petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Flower2
          className="absolute top-16 left-[8%] text-blush-200/60 animate-float-slow"
          size={28}
          strokeWidth={1}
        />
        <Flower2
          className="absolute bottom-24 left-[20%] text-sage-200/70 animate-float"
          size={20}
          strokeWidth={1}
        />
        <Flower2
          className="absolute top-1/3 right-[10%] text-blush-200/50 animate-float"
          size={34}
          strokeWidth={1}
        />
        <Sparkles
          className="absolute bottom-1/4 right-[22%] text-sage-300/60 animate-float-slow"
          size={18}
          strokeWidth={1}
        />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ---------------- LEFT: MESSAGE ---------------- */}
          <section className="order-2 lg:order-1">
            <div
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-sage-200/70 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sage-600 animate-fade-rise"
              style={{ animationDelay: '0ms' }}
            >
              <Heart size={13} strokeWidth={1.75} />
              Maui's Check-In
            </div>

            <h1
              className="mb-6 font-serif text-4xl leading-tight text-zinc-800 sm:text-5xl animate-fade-rise"
              style={{ animationDelay: '80ms' }}
            >
              Hi there,
              <br />
              <span className="italic text-blush-500">what's up today?</span>
            </h1>

            <div
              className="mb-10 space-y-5 text-[15px] leading-relaxed text-zinc-500 sm:text-base animate-fade-rise"
              style={{ animationDelay: '160ms' }}
            >
              <p>
                Just wanted to check in and see how you're doing today. If
                you've had a good day, that's wonderful — and if not, that's
                okay too.
              </p>
              <p className="text-blush-600 font-semibold">
                Hi, what's up today? Are you okay?
              </p>
              <p>
                No matter the answer, I'm here to listen. Sometimes the small
                moments of truth are the ones that matter most.
              </p>
            </div>

            {/* Divider */}
            <div
              className="mb-10 h-px w-16 bg-gradient-to-r from-blush-300 to-transparent animate-fade-rise"
              style={{ animationDelay: '220ms' }}
            />

            {/* Interactive Zone */}
            <div
              className="animate-fade-rise rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_35px_80px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm"
              style={{ animationDelay: '280ms' }}
            >
              <p className="mb-5 text-sm text-slate-500">
                Drag the left choice onto the right card to continue, or tap
                the left button if you&rsquo;re sure.
              </p>
              {!accepted ? (
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
                  <button
                    draggable
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onClick={handleAcceptClick}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-sage-700 via-sage-600 to-blush-500 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_15px_35px_-15px_rgba(16,67,49,0.5)] transition-all duration-500 hover:from-sage-600 hover:via-sage-500 hover:to-blush-400 active:scale-[0.98]"
                  >
                    <span className="relative z-10">{acceptLabel}</span>
                    <MoveRight
                      size={16}
                      strokeWidth={1.75}
                      className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </button>
                  <button
                    type="button"
                    onDragOver={handleNoDragOver}
                    onDragLeave={handleNoDragLeave}
                    onDrop={handleNoDrop}
                    onClick={(event) => event.preventDefault()}
                    aria-disabled="true"
                    className={`inline-flex h-14 min-w-[8rem] items-center justify-center rounded-full border-2 border-dashed px-6 text-sm font-semibold transition-all duration-300 ${dragOverNo ? 'border-blush-500 bg-blush-50 text-blush-700 shadow-[0_6px_20px_-12px_rgba(196,107,87,0.45)]' : 'border-slate-300 bg-slate-100 text-slate-600'} cursor-not-allowed`}
                  >
                    {noLabel}
                  </button>
                </div>
              ) : (
                <div className="animate-scale-in rounded-2xl border border-sage-200/70 bg-sage-50/80 px-7 py-6 backdrop-blur-sm">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-400 text-white">
                      <Check size={16} strokeWidth={2.25} />
                    </span>
                    <h2 className="font-serif text-lg text-zinc-800">
                      Nice to hear.
                    </h2>
                  </div>
                  <p className="pl-11 text-[14.5px] leading-relaxed text-zinc-500">
                    Thanks for sharing how you feel. Your truth matters,
                    and I'm here whenever you want to say more.
                  </p>
                </div>
              )}
            </div>

            {modalType !== 'none' ? (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 px-4 py-6 backdrop-blur-sm">
                <div className="w-full max-w-xl rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)]">
                  {modalType === 'good' ? (
                    <>
                      <div className="mb-5 rounded-3xl bg-sage-100 px-5 py-4">
                        <h2 className="text-2xl font-semibold text-sage-900">
                          Are you sure you are good?
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                          If you want, take a second to check in before moving
                          forward.
                        </p>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                        <button
                          type="button"
                          onClick={handleGoodCancel}
                          className="rounded-full border border-slate-300 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
                        >
                          Not yet
                        </button>
                        <button
                          type="button"
                          onClick={handleYesClick}
                          className="rounded-full bg-gradient-to-r from-blush-500 via-sage-700 to-sage-600 px-7 py-4 text-base font-semibold text-white shadow-[0_18px_45px_-20px_rgba(34,110,100,0.65)] transition duration-300 hover:scale-[1.01] hover:shadow-[0_20px_50px_-15px_rgba(34,110,100,0.7)]"
                        >
                          Yees
                        </button>
                      </div>
                    </>
                  ) : modalType === 'talk' ? (
                    <>
                      <div className="mb-5 rounded-3xl bg-blush-100 px-5 py-4">
                        <h2 className="text-2xl font-semibold text-blush-900">
                          Need to talk?
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                          Please screenshot this page and send it directly to owner Maui.
                        </p>
                      </div>
                      <div className="mb-5 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-inner">
                        <p className="font-medium">Share with Maui</p>
                        <p className="mt-1 text-blush-700">
                          Screenshot and send this check-in directly to Maui so he can see you reached out.
                        </p>
                      </div>
                      <textarea
                        value={moodInput}
                        onChange={(event) => setMoodInput(event.target.value)}
                        placeholder="Write your mood today or the message you want to say..."
                        className="mb-5 h-28 w-full rounded-3xl border border-blush-200 bg-blush-50 p-4 text-sm text-slate-900 outline-none focus:border-blush-400 focus:ring-2 focus:ring-blush-100"
                      />
                      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                        <button
                          type="button"
                          onClick={() => setModalType('none')}
                          className="rounded-full border border-slate-300 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          onClick={handleMoodSubmit}
                          className="rounded-full bg-blush-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blush-500"
                        >
                          Save message
                        </button>
                      </div>
                    </>
                  ) : modalType === 'preview' ? (
                    <>
                      <div className="mb-5 rounded-3xl bg-blush-100 px-5 py-4">
                        <h2 className="text-2xl font-semibold text-blush-900">
                          Ready to screenshot
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                          Here is your message for Maui. Screenshot this and send it directly.
                        </p>
                      </div>
                      <div className="rounded-3xl border border-slate-200 bg-white px-5 py-5 text-sm text-slate-800 shadow-inner">
                        <p className="font-medium text-slate-900">Your message</p>
                        <p className="mt-3 whitespace-pre-line rounded-3xl bg-slate-50 px-4 py-3 text-slate-700">
                          {moodInput || 'No message provided.'}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                        <button
                          type="button"
                          onClick={() => setModalType('none')}
                          className="rounded-full border border-slate-300 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100"
                        >
                          Close
                        </button>
                      </div>
                    </>
                  ) : modalType === 'share' ? (
                    <>
                      <div className="mb-5 rounded-3xl bg-blush-50 px-5 py-5 shadow-sm">
                        <h2 className="text-2xl font-semibold text-blush-900">
                          No need to upload here.
                        </h2>
                        <p className="mt-3 text-sm text-slate-600">
                          If you're sending a photo, just share it on Instagram.
                          This page is just a friendly check-in.
                        </p>
                      </div>

                      {shareStatus === 'none' ? (
                        <>
                          <div className="mb-5 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-inner">
                            <p className="font-medium">Instagram status</p>
                            <p className="mt-1 text-blush-700">
                              Tell us if the photo is already sent, or if you don't want to send one.
                            </p>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <button
                              type="button"
                              onClick={() => setShareStatus('sent')}
                              className="inline-flex items-center justify-center gap-2 rounded-3xl border border-sage-700 bg-sage-50 px-5 py-4 text-sm font-semibold text-sage-900 transition hover:bg-sage-100"
                            >
                              <Image size={16} />
                              Sent already
                            </button>
                            <button
                              type="button"
                              onClick={() => setShareStatus('skip')}
                              className="inline-flex items-center justify-center gap-2 rounded-3xl border border-blush-500 bg-blush-50 px-5 py-4 text-sm font-semibold text-blush-900 transition hover:bg-blush-100"
                            >
                              <X size={16} />
                              I don't want
                            </button>
                          </div>
                        </>
                      ) : shareStatus === 'sent' ? (
                        <div className="rounded-3xl border border-sage-200 bg-sage-50 px-5 py-5 text-sm text-sage-900 shadow-inner">
                          <p className="text-lg font-semibold text-sage-800">
                            Message sent
                          </p>
                          <p className="mt-2 text-slate-600">
                            "I love you bebi and I miss you" — Maui
                          </p>
                          <div className="mt-4 overflow-hidden rounded-3xl bg-white p-3 shadow-inner">
                            <img
                              src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExenkwc3ZxZ3BrdnRuODAzdG90Z3l1bjE5YTZvaHRhcng3ZWJidHRzNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/SD9CLtBiqbJHsdu4de/giphy.gif"
                              alt="Happy heart animated gif"
                              className="mx-auto w-full rounded-3xl object-contain"
                              style={{ maxHeight: '320px' }}
                            />
                          </div>
                          <div className="mt-4 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setModalType('none')}
                              className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(16,86,60,0.75)] transition duration-300 hover:bg-sage-600 hover:shadow-[0_14px_30px_-18px_rgba(16,86,60,0.9)]"
                            >
                              <Check size={16} />
                              Done
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-3xl border border-blush-200 bg-blush-50 px-5 py-5 text-sm text-blush-900 shadow-inner">
                          <p className="text-lg font-semibold text-blush-800">
                            Maui is sad
                          </p>
                          <p className="mt-2 text-slate-600">
                            He’s feeling blue without the photo.🧸😢
                          </p>
                          <div className="mt-4 overflow-hidden rounded-3xl bg-white p-3 shadow-inner">
                            <img
                              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDM0cnU1MGZhejhhMXNmMzR5aTdyejhuY2hiZWRxY3F5a2FxdHVlNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ZP9QaumB9RWuc/giphy.gif"
                              alt="Sad guy crying gif"
                              className="mx-auto w-full rounded-3xl object-contain"
                              style={{ maxHeight: '320px' }}
                            />
                          </div>
                          <div className="mt-4 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setModalType('none')}
                              className="rounded-full bg-blush-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blush-600"
                            >
                              Done
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  ) : null}
                </div>
              </div>
            ) : null}
          </section>

          {/* ---------------- RIGHT: FLORAL VISUAL ---------------- */}
          <section
            className="order-1 lg:order-2 animate-fade-rise"
            style={{ animationDelay: '120ms' }}
          >
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)]">
              <img
                src="https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=1200&auto=format&fit=crop"
                alt="Soft arrangement of pale roses and greenery"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
              />
              {/* subtle gradient veil for text legibility / mood */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Floating caption chip */}
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/30 bg-white/20 px-4 py-3 backdrop-blur-md">
                <p className="font-serif text-sm italic text-white/95">
                  &ldquo;Flowers always make people better, happier, and more
                  helpful.&rdquo;
                </p>
              </div>
            </div>

            {/* Small decorative caption under the card */}
            <p className="mt-5 text-center text-xs uppercase tracking-[0.25em] text-zinc-400">
              Sent with care, not perfection
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}