import { Mail, MapPin, Phone } from 'lucide-react'

const Contact = () => (
    <section className="bg-slate-50 px-5 py-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">We’re here to help</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0B1220] sm:text-4xl">Contact Us</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">Questions about clubs, fixtures or association programmes?</p>
        </div>
        <aside className="bg-[#0B1220] p-6 text-white sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-green-400">Get in Touch</p>
          <h2 className="mt-3 text-3xl font-bold">Association Office</h2>
          <div className="mt-8 space-y-6">
            <div className="flex gap-4"><MapPin className="shrink-0 text-green-400" /><div><h3 className="font-bold">Address</h3><p className="mt-1 text-sm text-slate-300">Faisalabad, Punjab, Pakistan</p></div></div>
            <div className="flex gap-4"><Phone className="shrink-0 text-green-400" /><div><h3 className="font-bold">Phone</h3><p className="mt-1 text-sm text-slate-300">+92 300 1234567</p></div></div>
            <div className="flex gap-4"><Mail className="shrink-0 text-green-400" /><div><h3 className="font-bold">Email</h3><p className="mt-1 text-sm text-slate-300">info@punjabfootball.pk</p></div></div>
          </div>
        </aside>
        <form className="border border-slate-200 bg-white p-6 sm:p-8" onSubmit={(event) => event.preventDefault()}>
          <h2 className="text-2xl font-bold text-[#0B1220]">Send a Message</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">Full name<input className="mt-2 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-green-600" placeholder="Enter your name" /></label>
            <label className="text-sm font-semibold text-slate-700">Email address<input type="email" className="mt-2 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-green-600" placeholder="name@example.com" /></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Subject<input className="mt-2 w-full border border-slate-300 px-4 py-3 font-normal outline-none focus:border-green-600" placeholder="How can we help?" /></label>
            <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Message<textarea rows="5" className="mt-2 w-full resize-none border border-slate-300 px-4 py-3 font-normal outline-none focus:border-green-600" placeholder="Write your message" /></label>
          </div>
          <button type="submit" className="mt-6 bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700">Send Message</button>
        </form>
      </div>
    </section>
)

export default Contact
