import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface TourBookingSectionProps {
  preselectedStage: string;
  preselectedTourDate: string;
}

interface FormState {
  parentName: string;
  email: string;
  phone: string;
  childNameAge: string;
  entryStage: string;
  tourPreference: string;
  notes: string;
}

interface FormErrors {
  parentName?: string;
  email?: string;
  phone?: string;
  childNameAge?: string;
}

const TOUR_SLOTS = [
  'Thu 14 May 2026 · 09:15 Open Morning',
  'Thu 04 Jun 2026 · 09:30 Early Years Morning',
  'Private Weekday Tour · Morning (09:30)',
  'Private Weekday Tour · Afternoon (14:00)',
];

const ENTRY_STAGES = [
  'Nursery (Ages 3–4)',
  'Reception & KS1 (Ages 4–7)',
  'KS2 Primary (Ages 7–11)',
];

export function TourBookingSection({
  preselectedStage,
  preselectedTourDate,
}: TourBookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    parentName: '',
    email: '',
    phone: '',
    childNameAge: '',
    entryStage: ENTRY_STAGES[0],
    tourPreference: TOUR_SLOTS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedStage) {
      const matched = ENTRY_STAGES.find((stage) =>
        stage.toLowerCase().includes(preselectedStage.toLowerCase())
      );
      if (matched) {
        setForm((prev) => ({ ...prev, entryStage: matched }));
        setSubmittedRef(null);
      }
    }
  }, [preselectedStage]);

  useEffect(() => {
    if (preselectedTourDate) {
      setForm((prev) => ({ ...prev, tourPreference: preselectedTourDate }));
      setSubmittedRef(null);
    }
  }, [preselectedTourDate]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter a parent or guardian full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a reachable telephone number.';
    }
    if (form.childNameAge.trim().length < 2) {
      nextErrors.childNameAge = "Please include your child's first name and current age.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const code = `ALB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      parentName: '',
      email: '',
      phone: '',
      childNameAge: '',
      entryStage: ENTRY_STAGES[0],
      tourPreference: TOUR_SLOTS[0],
      notes: '',
    });
  };

  return (
    <section id="tour-booking" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Visiting Context */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-emerald-900 mb-2">
                Visit Alderbrook
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance mb-4">
                Walk our classrooms during a normal school morning.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you are exploring Nursery entry for a two-year-old or looking for a calmer
                Key Stage 2 class, our Registrar replies to every tour request within one school
                working day.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-4 text-sm">
              <div>
                <div className="font-semibold text-slate-900">Campus Address</div>
                <p className="text-slate-600 mt-0.5">
                  1420 Alderbrook Trail, Boulder, CO 80302
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-900">Admissions Office Hours</div>
                <p className="text-slate-600 mt-0.5 tabular-nums">
                  Monday to Friday, 8:00 AM – 5:30 PM · (303) 555-0194
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-900">Direct Email</div>
                <p className="text-slate-600 mt-0.5">admissions@alderbrookschool.org</p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry / Tour Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 lg:p-10">
            {submittedRef ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-900 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                      Tour Request Confirmed · {submittedRef}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 mt-1">
                      Thank you, {form.parentName}.
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Our Registrar has received your visit request for{' '}
                  <span className="font-semibold text-slate-900">{form.childNameAge}</span>{' '}
                  ({form.entryStage}) and will email joining instructions to{' '}
                  <span className="font-semibold text-slate-900">{form.email}</span> shortly.
                </p>

                <dl className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 text-sm">
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Preferred Visit</dt>
                    <dd className="font-medium text-slate-900 text-right">{form.tourPreference}</dd>
                  </div>
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Stage of Interest</dt>
                    <dd className="font-medium text-slate-900 text-right">{form.entryStage}</dd>
                  </div>
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Reference Number</dt>
                    <dd className="font-mono font-semibold text-emerald-900 tabular-nums">
                      {submittedRef}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Parent or Guardian Name
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="e.g. Dr. Hannah Patel"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.parentName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="childNameAge"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Child&apos;s First Name &amp; Age
                    </label>
                    <input
                      id="childNameAge"
                      type="text"
                      value={form.childNameAge}
                      onChange={(e) => setForm({ ...form, childNameAge: e.target.value })}
                      placeholder="e.g. Maya, age 3"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    />
                    {errors.childNameAge && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.childNameAge}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Telephone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(303) 555-0142"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="entryStage"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Target Entry Stage
                    </label>
                    <select
                      id="entryStage"
                      value={form.entryStage}
                      onChange={(e) => setForm({ ...form, entryStage: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    >
                      {ENTRY_STAGES.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tourPreference"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Preferred Visit Slot
                    </label>
                    <select
                      id="tourPreference"
                      value={form.tourPreference}
                      onChange={(e) => setForm({ ...form, tourPreference: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                    >
                      {TOUR_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Questions or Learning Support Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share preferred start term, dietary notes, or questions for our staff..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-900 focus:ring-1 focus:ring-emerald-900"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    No application fee is charged to visit campus or attend an Open Morning.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Campus Tour
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
