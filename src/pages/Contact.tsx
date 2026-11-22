import { useState } from 'react'
import { Field, PageTitle } from '../components/ui'

const contacts: [string, string][] = [
  ['For business related queries:', 'info@wowvastra.com'], ['For career opportunities:', 'careers@wowvastra.com'],
  ['For press related queries:', 'press@wowvastra.com'], ['For Bridal Appointments:', 'Hyderabad: store@wowvastra.com'],
  ['Operating & Registered Address', 'Wow Vastra, Hyderabad, India'], ['For order related queries:', 'orders@wowvastra.com'],
]

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <PageTitle title="Let’s connect" sub="Discover tradition with Wow Vastra. Need assistance? Our team is here for you." />
      <div className="mx-auto grid max-w-[1100px] gap-12 px-[var(--mm-margin)] pb-[var(--mm-section)] pt-6 lg:grid-cols-2">
        <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <Field label="Full Name" placeholder="Enter your full name" />
          <Field label="Email ID" type="email" placeholder="Enter your email" />
          <Field label="Country" options={['(India) +91', '(UK) +44', '(US) +1']} placeholder="(India) +91" />
          <Field label="Mobile Number" type="tel" placeholder="Mobile Number" />
          <Field label="Select Service" options={['Bridal appointment', 'Couture enquiry', 'Order support']} />
          <Field label="Preferred Contact Method" options={['Email', 'Phone', 'WhatsApp']} />
          <Field label="Message" area placeholder="Write your message" />
          <button className="mm-label min-h-11 bg-black text-white hover:opacity-70">Submit</button>
          {sent && <p role="status" className="toast mm-body text-[var(--mm-accent)]">Thank you — our team will be in touch shortly.</p>}
        </form>
        <dl className="flex flex-col gap-6">
          {contacts.map(([k, v]) => <div key={k}><dt className="mm-label mb-1 text-[var(--mm-grey-dark)]">{k}</dt><dd className="text-[15px]">{v}</dd></div>)}
        </dl>
      </div>
    </>
  )
}
