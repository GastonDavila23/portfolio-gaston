"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappContactUrl, getWhatsAppMessage } from "@/data/site";

const visitorNameKey = "portfolio.whatsapp.visitorName";

function rememberName(name: string) {
  try {
    if (name) {
      localStorage.setItem(visitorNameKey, name);
    } else {
      localStorage.removeItem(visitorNameKey);
    }
  } catch {
    // WhatsApp still works when browser storage is unavailable.
  }
}

export function WhatsAppForm({ buttonClassName }: { buttonClassName: string }) {
  const nameInput = useRef<HTMLInputElement>(null);
  const messageInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const storedName = localStorage.getItem(visitorNameKey);
      if (storedName && nameInput.current && !nameInput.current.value) {
        nameInput.current.value = storedName;
      }
    } catch {
      // The field stays editable when browser storage is unavailable.
    }
  }, []);

  return (
    <form
      id="whatsapp"
      action={whatsappContactUrl}
      method="get"
      className="mt-6 max-w-sm scroll-mt-6"
      onSubmit={() => {
        const name = nameInput.current?.value.trim() ?? "";
        rememberName(name);
        if (messageInput.current) {
          messageInput.current.value = getWhatsAppMessage(name);
        }
      }}
    >
      <label htmlFor="visitor-name" className="block text-sm font-medium text-slate-300">
        Tu nombre (opcional)
      </label>
      <input
        id="visitor-name"
        ref={nameInput}
        type="text"
        autoComplete="given-name"
        maxLength={80}
        aria-describedby="visitor-name-help"
        onBlur={(event) => rememberName(event.currentTarget.value.trim())}
        className="mt-2 min-h-12 w-full rounded-xl border border-slate-400 bg-[#19212B] px-4 py-3 text-[#F1F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
      />
      <p id="visitor-name-help" className="mt-2 text-sm text-slate-300">
        Se recuerda en este navegador. Podés editarlo o borrarlo.
      </p>
      <input ref={messageInput} type="hidden" name="text" defaultValue={getWhatsAppMessage("")} />
      <button type="submit" className={`${buttonClassName} mt-3 w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 sm:w-auto`}>
        <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
        Escribime por WhatsApp
      </button>
    </form>
  );
}
