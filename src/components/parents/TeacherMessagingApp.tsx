"use client";

import React, { useState } from "react";
import { Send, ArrowRight, CheckCheck, MessageSquare, ShieldAlert } from "lucide-react";
import { MOCK_TEACHER_THREADS, TeacherThread } from "@/data/schoolData";
import { Alert, Button, Card, EmptyState, StatusBadge } from "@/components/ui/Primitives";
import { toPersianDigits } from "@/lib/jalali";

const MAX_MSG_LEN = 350;

export function TeacherMessagingApp() {
  const [threads, setThreads] = useState<TeacherThread[]>(MOCK_TEACHER_THREADS);
  const [selectedId, setSelectedId] = useState<string | null>(MOCK_TEACHER_THREADS[0]?.id ?? null);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const activeThread = threads.find((t) => t.id === selectedId) ?? null;

  const selectThread = (id: string) => {
    setSelectedId(id);
    setMobileShowChat(true);
    setError(null);
    setSentNotice(null);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unreadCount: 0 } : t))
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentNotice(null);
    if (!activeThread) return;

    const trimmed = draft.trim();
    if (trimmed.length < 3) {
      setError("متن پیام باید حداقل ۳ کاراکتر باشد.");
      return;
    }
    if (trimmed.length > MAX_MSG_LEN) {
      setError(`حداکثر طول پیام ${toPersianDigits(MAX_MSG_LEN)} کاراکتر است.`);
      return;
    }

    const newMessage = {
      id: `msg-${Date.now()}`,
      sender: "parent" as const,
      senderTitle: "ولی دانش‌آموز (شما — نمایشی)",
      body: trimmed,
      sentAtJalali: "هم‌اکنون (نمایشی)",
      read: true,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastUpdatedJalali: "هم‌اکنون",
              messages: [...t.messages, newMessage],
            }
          : t
      )
    );
    setDraft("");
    setSentNotice("پیام شما در نمای آزمایشی به رشته گفتگو اضافه شد.");
  };

  return (
    <div className="space-y-5">
      <Alert tone="warning" title="ارتباط نمایشی بدون افشای شماره شخصی">
        <div className="flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            در این پیام‌رسان نمایشی تنها عنوان نقش آموزشی نمایش داده می‌شود و شماره تماس شخصی معلمان افشا نمی‌گردد. ارسال و دریافت واقعی نیازمند بک‌اند و کنترل دسترسی است.
          </span>
        </div>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Thread List Column (Shown by default on mobile when mobileShowChat is false) */}
        <Card
          className={`lg:col-span-4 p-4 space-y-3 ${
            mobileShowChat ? "hidden lg:block" : "block"
          }`}
        >
          <h2 className="text-base font-bold text-navy px-1">گفتگوهای آموزشی (نمایشی)</h2>

          {threads.length > 0 ? (
            <div className="space-y-2">
              {threads.map((thread) => {
                const selected = thread.id === selectedId;
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => selectThread(thread.id)}
                    aria-current={selected ? "true" : undefined}
                    className={`w-full text-start p-3.5 rounded-xl border transition-colors min-h-[68px] ${
                      selected
                        ? "bg-brand-blue-soft border-brand-blue"
                        : "bg-surface-bg border-line hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-[#1F75AD] truncate">
                        {thread.gradeLabel}
                      </span>
                      <span className="text-[11px] text-[#4F6374] shrink-0">
                        {thread.lastUpdatedJalali}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-navy truncate">{thread.teacherRoleTitle}</p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-[#4F6374] truncate">{thread.subject}</p>
                      {thread.unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-brand-yellow text-navy text-[11px] font-bold shrink-0">
                          {toPersianDigits(thread.unreadCount)} جدید
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={<MessageSquare className="w-6 h-6" />}
              title="گفتگویی وجود ندارد"
              description="هنوز رشته‌گفتگوی نمونه‌ای ثبت نشده است."
            />
          )}
        </Card>

        {/* Active Conversation Panel */}
        <Card
          className={`lg:col-span-8 p-5 flex flex-col justify-between min-h-[460px] ${
            mobileShowChat ? "flex" : "hidden lg:flex"
          }`}
        >
          {activeThread ? (
            <>
              <div>
                <div className="pb-4 border-b border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMobileShowChat(false)}
                      aria-label="بازگشت به فهرست گفتگوها"
                      className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl border border-line-strong text-navy inline-flex items-center justify-center"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-navy">
                        {activeThread.teacherRoleTitle}
                      </h2>
                      <p className="text-xs text-[#4F6374]">{activeThread.subject}</p>
                    </div>
                  </div>
                  <StatusBadge tone="demo">{activeThread.gradeLabel}</StatusBadge>
                </div>

                {/* Messages */}
                <div className="py-5 space-y-3 max-h-[360px] overflow-y-auto">
                  {activeThread.messages.map((msg) => {
                    const isParent = msg.sender === "parent";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isParent ? "items-start" : "items-end"}`}
                      >
                        <div
                          className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                            isParent
                              ? "bg-navy text-white rounded-br-sm"
                              : "bg-surface-bg border border-line text-ink rounded-bl-sm"
                          }`}
                        >
                          <p
                            className={`text-[11px] font-semibold mb-1 ${
                              isParent ? "text-brand-yellow" : "text-[#1F75AD]"
                            }`}
                          >
                            {msg.senderTitle}
                          </p>
                          <p>{msg.body}</p>
                          <div
                            className={`flex items-center justify-end gap-1 mt-1.5 text-[11px] ${
                              isParent ? "text-[#DCECF9]" : "text-[#4F6374]"
                            }`}
                          >
                            <span>{msg.sentAtJalali}</span>
                            {msg.read && <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Composer */}
              <form onSubmit={handleSend} noValidate className="pt-4 border-t border-line space-y-3">
                {error && <Alert tone="error">{error}</Alert>}
                {sentNotice && <Alert tone="success">{sentNotice}</Alert>}

                <div>
                  <label htmlFor="teacher-msg-input" className="block text-xs font-semibold text-navy mb-1.5">
                    ارسال پیام نمایشی به {activeThread.teacherRoleTitle}
                  </label>
                  <textarea
                    id="teacher-msg-input"
                    rows={3}
                    maxLength={MAX_MSG_LEN}
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      setError(null);
                    }}
                    placeholder="پیام خود را درباره وضعیت درسی یا هماهنگی تربیتی بنویسید..."
                    className="w-full p-3 rounded-xl border border-line-strong bg-surface-bg text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  <div className="flex items-center justify-between gap-2 mt-1.5">
                    <span className="text-xs text-[#4F6374]">
                      {toPersianDigits(draft.length)} / {toPersianDigits(MAX_MSG_LEN)} کاراکتر
                    </span>
                    <Button type="submit" variant="primary" size="sm">
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>ارسال پیام (نمایشی)</span>
                    </Button>
                  </div>
                </div>
              </form>
            </>
          ) : (
            <EmptyState
              icon={<MessageSquare className="w-7 h-7" />}
              title="یک گفتگو را انتخاب کنید"
              description="برای مشاهده تاریخچه پیام‌ها یکی از گفتگوهای ستون کناری را برگزینید."
            />
          )}
        </Card>
      </div>
    </div>
  );
}
