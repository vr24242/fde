import { ArrowRight, LoaderCircle } from "lucide-react";

export function SubmitBar({ sending, label, formError }: { sending: boolean; label: string; formError: string }) {
  return (
    <div className="border-t border-line pt-7">
      <p role="alert" aria-live="assertive" className="mb-4 min-h-0 text-[0.95rem] font-semibold text-[#c8102e] empty:mb-0">
        {formError}
      </p>
      <button type="submit" className="btn btn-black w-full sm:w-auto sm:min-w-56" disabled={sending}>
        {sending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending
          </>
        ) : (
          <>
            {label} <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );
}
