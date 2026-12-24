import { site } from "@/lib/site";

/** Two distinct native actions in the space of one secondary control. */
export function OfficeContactLinks({ className = "" }: { className?: string }) {
  const action = "inline-flex min-h-11 min-w-11 flex-1 items-center justify-center rounded-full px-2 underline-offset-4 hover:underline";
  return (
    <span role="group" aria-label="Contact the office" className={`btn btn-outline gap-0 px-1 py-0 ${className}`}>
      <a href={site.phoneHref} aria-label={`Call the office at ${site.phone}`} className={action}>Call</a>
      <span aria-hidden="true" className="text-xs font-normal">or</span>
      <a href={site.smsHref} aria-label={`Text the office at ${site.phone}`} className={action}>Text</a>
    </span>
  );
}
