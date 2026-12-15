import { useState, type ReactNode } from "react";
import {
  useForm,
  type SubmitHandler,
  type UseFormRegisterReturn,
} from "react-hook-form";

/* ============================================================================
 * 1. EDIT YOUR CONTENT HERE
 * ========================================================================== */

const HEADLINE = ["Tell us about", "the project"]; // line 2 is shown in gray

const EMAIL = "contact@prismadverto.com";
const PHONE = "+91 9278388499";
const ADDRESS = ["Based in India", "Serving the US, UK & worldwide"];

// Social icons. Replace the "#" links with your real profile URLs.
const SOCIALS = [
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "X", href: "#" },
  { name: "WhatsApp", href: "https://wa.me/919278388499" },
];

const SERVICES = ["Crafted websites", "Website redesign", "eCommerce design", "CMS & dynamic sites"];
const BUDGETS = ["3k - 5k", "5k - 10k", "10k - 20k", "20k - 40k", "40k+"]; // add a currency if you like

// Where the form is sent (your backend, Formspree, Web3Forms...).
// With Vite, set VITE_CONTACT_ENDPOINT in your .env file.
const ENDPOINT: string =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CONTACT_ENDPOINT ??
  "/api/contact";

// Text inputs: no box, only a line underneath
const INPUT =
  "w-full border-0 border-b border-[#c9c9c9] rounded-none bg-white py-4 text-lg text-black p-2" +
  "text-black placeholder:text-[#9a9a9a] outline-none transition-colors focus:border-black";

// Small uppercase labels ("EMAIL", "ADDRESS"...)
const LABEL = "text-xs font-medium uppercase tracking-[0.08em] text-white/50";

// Gray info text under those labels
const INFO = "mt-4 text-lg text-white leading-snug text-[#8a8a8a]";

// Heading above each chip group
const GROUP_TITLE = "text-xl text-white text-[#222]";

/* ============================================================================
 * 3. SMALL COMPONENTS
 * ========================================================================== */

interface FormValues {
  email: string;
  firstName: string;
  company: string;
  message: string;
  services: string[];
  budget: string;
  agree: boolean;
  website: string; // hidden spam trap, must stay empty
}

/** Wraps an input and shows its error message just under the line. */
function Field({ error, children }: { error?: string; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      {error && (
        <p role="alert" className="absolute left-0 top-full mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** A clickable pill. Works as a checkbox (many) or a radio (one). */
function Chip({
  type,
  label,
  value,
  input,
}: {
  type: "checkbox" | "radio";
  label: string;
  value: string;
  input: UseFormRegisterReturn;
}) {
  return (
    <label className="cursor-pointer">
      <input type={type} value={value} className="peer sr-only" {...input} />
      <span
        className="block rounded border border-[#cfcfcf] px-2.5 py-1.5 text-[15px] text-white transition-colors
                   hover:border-black peer-checked:border-[#222] peer-checked:bg-[#222] peer-checked:text-white
                   peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black"
      >
        {label}
      </span>
    </label>
  );
}

/** Simple outline icons. Add a new `case` to add another network. */
function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "LinkedIn":
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "X":
      return (
        <svg {...common}>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
    default: // WhatsApp (speech bubble)
      return (
        <svg {...common}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      );
  }
}

/* ============================================================================
 * 4. THE PAGE
 * ========================================================================== */

export default function Contact() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      email: "",
      firstName: "",
      company: "",
      message: "",
      services: [],
      budget: "",
      agree: false,
      website: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    setSent(false);

    // Spam trap filled in: act as if it worked, send nothing.
    if (values.website) {
      setSent(true);
      return;
    }

    try {
      const { website: _trap, ...data } = values;
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Request failed");

      reset();
      setSent(true);
    } catch {
      setError("root.server", {
        message: `Something went wrong. Please try again or email ${EMAIL}.`,
      });
    }
  };

  return (
    <main>
      {/* Dark strip so your white header text stays readable.
          Delete this line if your header already works on a light page. */}
     

      <div className="md:mx-auto md:max-w-7xl md:pb-24 md:pt-40 py-30 text-white">
        {/* ---------- Top: headline + contact info ---------- */}
        <section className="grid gap-x-6 gap-y-14 lg:grid-cols-2 md:px-0 px-5">
          <h1 className="text-[clamp(3rem,6.6vw,8rem)] text-white leading-[1.02] tracking-[-0.04em]">
            {HEADLINE[0]}
            <br />
            <span className="text-[#8a8a8a]">{HEADLINE[1]}</span>
          </h1>

          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2">
            <div>
              <h2 className={LABEL}>Email</h2>
              <a href={`mailto:${EMAIL}`} className={`${INFO} block hover:text-black`}>
                {EMAIL}
              </a>
            </div>

            <div>
              <h2 className={LABEL}>Address</h2>
              <p className={INFO}>
                {ADDRESS.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>

            <div>
              <h2 className={LABEL}>Phone</h2>
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className={`${INFO} block hover:text-black`}
              >
                {PHONE}
              </a>
            </div>

            <div>
              <h2 className={LABEL}>Follow us</h2>
              <ul className="mt-4 flex gap-4 text-[#fff]">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="block transition-colors hover:text-black"
                    >
                      <SocialIcon name={s.name} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Form ---------- */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Contact form"
          className="mt-28 lg:mt-40 md:px-0 px-5"
        >
          {/* Four underlined fields */}
          <div className="grid gap-x-6 gap-y-14 lg:grid-cols-2 lg:gap-y-20">
            <Field error={errors.email?.message}>
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={INPUT}
                {...register("email", {
                  required: "Please enter your email.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                    message: "That email doesn't look right.",
                  },
                })}
              />
            </Field>

            <Field error={errors.firstName?.message}>
              <input
                type="text"
                placeholder="First Name"
                aria-label="First name"
                autoComplete="given-name"
                aria-invalid={!!errors.firstName}
                className={INPUT}
                {...register("firstName", { required: "Please enter your first name." })}
              />
            </Field>

            <Field>
              <input
                type="text"
                placeholder="Company name"
                aria-label="Company name"
                autoComplete="organization"
                className={INPUT}
                {...register("company")}
              />
            </Field>

            <Field>
              <input
                type="text"
                placeholder="Want to add anything else?"
                aria-label="Anything else you want to add"
                className={INPUT}
                {...register("message")}
              />
            </Field>
          </div>

          {/* Services (pick many) + Budget (pick one) */}
          <div className="mt-20 grid gap-x-6 gap-y-14 lg:grid-cols-2">
            <fieldset>
              <legend className={GROUP_TITLE}>What services are you looking for?</legend>
              <div className="relative mt-6 flex flex-wrap gap-3 text-white">
                {SERVICES.map((service) => (
                  <Chip
                    key={service}
                    type="checkbox"
                    label={service}
                    value={service}
                    input={register("services", {
                      validate: (v) => v.length > 0 || "Pick at least one service.",
                    })}
                  />
                ))}
                {errors.services && (
                  <p role="alert" className="absolute left-0 top-full mt-2 text-sm text-red-600">
                    {errors.services.message}
                  </p>
                )}
              </div>
            </fieldset>

            <fieldset>
              <legend className={GROUP_TITLE}>Budget indication</legend>
              <div className="relative mt-6 flex flex-wrap gap-3">
                {BUDGETS.map((budget) => (
                  <Chip
                    key={budget}
                    type="radio"
                    label={budget}
                    value={budget}
                    input={register("budget", { required: "Please choose a budget." })}
                  />
                ))}
                {errors.budget && (
                  <p role="alert" className="absolute left-0 top-full mt-2 text-sm text-red-600">
                    {errors.budget.message}
                  </p>
                )}
              </div>
            </fieldset>
          </div>

          {/* Hidden spam trap: people never see it */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>
              Website
              <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
            </label>
          </div>

          {/* Terms */}
          <div className="relative mt-20">
            <label className="flex cursor-pointer items-center gap-3 text-[15px] font-light text-[#6f6f6f]">
              <input
                type="checkbox"
                className="h-4 w-4 accent-black"
                {...register("agree", { required: "Please accept the terms to continue." })}
              />
              <span>
                I agree with the{" "}
                <a href="/terms-and-conditions" className="underline hover:text-black">
                  Terms &amp; conditions
                </a>{" "}
                &amp;{" "}
                <a href="/privacy-policy" className="underline hover:text-black">
                  privacy policy
                </a>
              </span>
            </label>
            {errors.agree && (
              <p role="alert" className="absolute left-0 top-full mt-1 text-sm text-red-600">
                {errors.agree.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex items-center gap-6 rounded-sm bg-[#222] py-1 pl-6 pr-1 text-lg font-light text-white
                         transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60
                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {isSubmitting ? "Sending…" : "Send message"}
              <span className="grid h-11 w-11 place-items-center border border-black bg-[#e4e4e4] text-black transition-transform group-hover:translate-x-0.5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </button>

            {sent && (
              <p role="status" className="text-lg font-light">
                Thank you. We'll be in touch soon.
              </p>
            )}
            {errors.root?.server && (
              <p role="alert" className="text-base text-red-600">
                {errors.root.server.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}