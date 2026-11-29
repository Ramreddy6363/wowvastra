"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";
import { writeTo } from "@/content/pages";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email, for example name@example.com"),
  country: z.string(),
  phone: z.string().regex(/^[0-9 ]{7,14}$/, "Enter 7 to 14 digits, without the country code"),
  type: z.enum(["enquire", "appointment"]),
  service: z.string().min(1, "Choose a service"),
  method: z.string().min(1, "Choose a contact method"),
  message: z.string().min(5, "Tell us a little about what you need"),
});
type F = z.infer<typeof schema>;
const sel = "h-control border border-line-2 bg-surface px-sp-16 text-lg hover:border-line-strong focus:border-2 focus:border-line-strong";

export function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<F>({ resolver: zodResolver(schema), defaultValues: { country: "+91", type: "enquire" } });
  return (
    <>
      <form onSubmit={handleSubmit(async () => { await new Promise((r) => setTimeout(r, 500)); })} noValidate className="mx-auto flex w-full max-w-[760px] flex-col gap-[18px] px-sp-16 pb-[60px] pt-[16px]">
        {isSubmitSuccessful && <p role="status" className="bg-surface-muted p-sp-16 text-md text-ok">Thank you. Our team will reach out shortly.</p>}
        <TextInput label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextInput label="Email ID" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-sp-10">
          <div className="flex flex-col gap-sp-5"><label htmlFor="country" className="text-sm uppercase tracking-label text-brand">Code</label><select id="country" className={sel} {...register("country")}><option>+91</option><option>+44</option><option>+1</option><option>+971</option></select></div>
          <TextInput label="Mobile number" type="tel" inputMode="numeric" autoComplete="tel-national" error={errors.phone?.message} {...register("phone")} />
        </div>
        <fieldset className="flex flex-wrap gap-x-sp-32 gap-y-sp-10"><legend className="mb-sp-10 text-sm uppercase tracking-label text-brand">I would like to</legend>
          <label className="flex items-center gap-sp-10"><input type="radio" value="enquire" {...register("type")} />Enquire</label>
          <label className="flex items-center gap-sp-10"><input type="radio" value="appointment" {...register("type")} />Book an appointment</label></fieldset>
        <div className="flex flex-col gap-sp-5"><label htmlFor="service" className="text-sm uppercase tracking-label text-brand">Select service</label>
          <select id="service" aria-invalid={!!errors.service || undefined} className={sel} {...register("service")}><option value="">Choose</option><option>Bridal couture</option><option>Menswear</option><option>Kidswear</option><option>Ready-to-wear</option><option>Virtual try-on</option></select>
          {errors.service && <p role="alert" className="text-sm text-danger">{errors.service.message}</p>}</div>
        <div className="flex flex-col gap-sp-5"><label htmlFor="method" className="text-sm uppercase tracking-label text-brand">Preferred contact method</label>
          <select id="method" aria-invalid={!!errors.method || undefined} className={sel} {...register("method")}><option value="">Choose</option><option>Phone call</option><option>WhatsApp</option><option>Email</option></select>
          {errors.method && <p role="alert" className="text-sm text-danger">{errors.method.message}</p>}</div>
        <div className="flex flex-col gap-sp-5"><label htmlFor="message" className="text-sm uppercase tracking-label text-brand">Message</label>
          <textarea id="message" rows={5} aria-invalid={!!errors.message || undefined} className="border border-line-2 bg-surface p-sp-16 text-lg hover:border-line-strong focus:border-2 focus:border-line-strong" {...register("message")} />
          {errors.message && <p role="alert" className="text-sm text-danger">{errors.message.message}</p>}</div>
        <Button type="submit" block loading={isSubmitting}>Submit</Button>
      </form>
      <section aria-labelledby="write" className="px-sp-16 pb-[100px] pt-[40px]">
        <h2 id="write" className="mb-[36px] text-center text-[22px] font-normal uppercase tracking-[3px] md:text-[28px] md:tracking-[5px] text-brand">Write to us</h2>
        <ul className="grid gap-sp-32 text-center md:grid-cols-3">{writeTo.map(([t, v]) => <li key={t}><h3 className="text-sm font-semibold uppercase tracking-label">{t}</h3><p className="mt-sp-5 text-md text-ink-2">{v}</p></li>)}</ul>
      </section>
    </>
  );
}
