"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Icon from "./Icon";

type ToastTone = "default" | "success" | "error";

type ToastMessage = {
  id: number;
  text: string;
  tone: ToastTone;
  action?: { label: string; onClick: () => void };
};

type ToastContextValue = {
  toast: (text: string, options?: { tone?: ToastTone; action?: ToastMessage["action"] }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<ToastMessage | null>(null);
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sequence = useRef(0);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const toast = useCallback<ToastContextValue["toast"]>((text, options = {}) => {
    sequence.current += 1;
    const next: ToastMessage = {
      id: sequence.current,
      text,
      tone: options.tone ?? "success",
      action: options.action,
    };

    if (timer.current) clearTimeout(timer.current);
    setMessage(next);
    setVisible(true);
    timer.current = setTimeout(() => {
      setVisible(false);
      timer.current = setTimeout(() => setMessage(null), 260);
    }, options.action ? 6000 : 3000);
  }, []);
  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-20 left-1/2 z-[70] w-[min(92vw,26rem)] -translate-x-1/2 pointer-events-none"
        role="status"
      >
        <div
          className={`flex items-center gap-3 bg-primary text-on-primary px-space-md py-3 shadow-2xl pointer-events-auto transition-[transform,opacity] duration-300 ${
            visible
              ? "animate-toast-in opacity-100"
              : "opacity-0 translate-y-3"
          }`}
        >
          <Icon
            className={`text-[18px] shrink-0 ${
              message?.tone === "error" ? "text-error-container" : "text-secondary-fixed"
            }`}
            name={message?.tone === "error" ? "error" : "check_circle"}
          />
          <span className="font-caption text-caption tracking-wide flex-1">{message?.text}</span>
          {message?.action && (
            <button
              className="font-label-caps text-[10px] uppercase tracking-widest text-secondary-fixed hover:text-on-primary transition-colors shrink-0"
              onClick={() => {
                message.action?.onClick();
                setVisible(false);
              }}
              type="button"
            >
              {message.action.label}
            </button>
          )}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>");
  return context;
}
