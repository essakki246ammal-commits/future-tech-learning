import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageSquare } from 'lucide-react';

interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  university: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactView: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: 'Course & Roadmap Advising',
    university: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid academic or personal email address.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please share a bit more detail (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedRecord({ ...values });
    setValues({
      name: '',
      email: '',
      topic: 'Course & Roadmap Advising',
      university: '',
      message: '',
    });
  };

  return (
    <div className="view-enter mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-800/80 pb-8">
        <p className="text-sm font-medium text-cyan-300">Contact & Student Advising</p>
        <h1 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Connect with the SkillSphere Team
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Have questions about selecting a learning roadmap, organizing a campus study cohort, or partnering on student internships? Send us a message below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Contact Details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <h2 className="font-display text-xl font-bold text-white">Direct Channels</h2>
            <p className="mt-2 text-sm text-slate-400">
              Our student success and curriculum advisors typically respond within 1 business day.
            </p>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  <dt className="font-semibold text-white">Student Support & Advising</dt>
                  <dd className="mt-0.5 text-slate-300">advising@skillsphere.edu</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageSquare className="mt-0.5 h-5 w-5 text-violet-400 shrink-0" />
                <div>
                  <dt className="font-semibold text-white">Campus Chapters & Partnerships</dt>
                  <dd className="mt-0.5 text-slate-300">campus@skillsphere.edu</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 text-cyan-400 shrink-0" />
                <div>
                  <dt className="font-semibold text-white">Innovation Studio Hub</dt>
                  <dd className="mt-0.5 text-slate-300">
                    440 University Innovation Way, Suite 300
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6">
            <h3 className="font-display text-base font-bold text-white">Advising Hours</h3>
            <dl className="mt-3 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <dt className="text-slate-400">Monday – Friday</dt>
                <dd className="font-mono tabular-nums">09:00 – 18:00</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Saturday Career Clinics</dt>
                <dd className="font-mono tabular-nums">10:00 – 14:00</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Validated Contact Form */}
        <div className="lg:col-span-7">
          {submittedRecord ? (
            <div className="rounded-2xl border border-emerald-500/40 bg-[#0B182C] p-8">
              <div className="flex items-center gap-3 text-emerald-300">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <h2 className="font-display text-2xl font-bold text-white">
                  Message Received
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Thank you, <strong className="text-white">{submittedRecord.name}</strong>. Your inquiry regarding{' '}
                <strong className="text-cyan-300">{submittedRecord.topic}</strong> has been logged for follow-up at{' '}
                <span className="font-mono text-slate-200">{submittedRecord.email}</span>.
              </p>

              <div className="mt-6 rounded-xl border border-slate-800 bg-[#070D1D] p-4 text-xs text-slate-300">
                <p className="font-semibold text-slate-200">Submitted Message Summary</p>
                <p className="mt-1.5 text-slate-400">{submittedRecord.message}</p>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="mt-6 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800 bg-[#0B1226] p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-white">Send an Inquiry</h2>
              <p className="mt-1 text-xs text-slate-400">
                Fields marked with * are required.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues({ ...values, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Ananya Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#070D1D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-700 focus:border-cyan-400 focus:ring-cyan-400/25'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues({ ...values, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@university.edu"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#070D1D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-700 focus:border-cyan-400 focus:ring-cyan-400/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-200">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(e) => setValues({ ...values, topic: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                  >
                    <option value="Course & Roadmap Advising">Course & Roadmap Advising</option>
                    <option value="Campus Club Partnership">Campus Club Partnership</option>
                    <option value="Employer & Internship Collaboration">
                      Employer & Internship Collaboration
                    </option>
                    <option value="Technical Support">Technical Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-university" className="block text-xs font-medium text-slate-200">
                    College / Organization (Optional)
                  </label>
                  <input
                    id="contact-university"
                    type="text"
                    value={values.university}
                    onChange={(e) => setValues({ ...values, university: e.target.value })}
                    placeholder="e.g. State Institute of Technology"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#070D1D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-200">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues({ ...values, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell us about your current major, career goals, or campus partnership idea..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#070D1D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-700 focus:border-cyan-400 focus:ring-cyan-400/25'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Submit Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
