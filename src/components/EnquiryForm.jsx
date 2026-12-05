import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from 'lucide-react'
import { fleet, services } from '../data/fleet'
import { site } from '../data/site'
import { enquiryWhatsappLink, submitEnquiry } from '../lib/enquiry'
import { WhatsAppIcon } from './ui/BrandIcons'
import Button from './ui/Button'

function Field({ label, error, children, required, hint, id, className = '', small = false }) {
  return (
    <div className={`flex min-w-0 flex-col ${small ? 'gap-1' : 'gap-1.5'} ${className}`}>
      <label htmlFor={id} className={`font-semibold text-emerald ${small ? 'text-[13px]' : 'text-sm'}`}>
        {label} {required && <span className="text-amber" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && !small && <p className="text-xs text-emerald/55">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-amber">
          <TriangleAlert className="size-3.5" aria-hidden /> {error.message}
        </p>
      )}
    </div>
  )
}

const today = () => new Date().toISOString().split('T')[0]

/**
 * Trip enquiry form. `defaults` pre-fills fields (e.g. from ?package= in the URL).
 * `compact` hides the trip-detail fields for the Contact page.
 * `quick` keeps only the essentials for the Plan Your Trip pop-up.
 */
export default function EnquiryForm({ defaults = {}, compact = false, quick = false }) {
  const uid = useId()
  const fid = (name) => `${uid}-${name}`
  const [status, setStatus] = useState({ state: 'idle' })
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched', defaultValues: { passengers: '', ...defaults } })
  const minDate = useMemo(today, [])
  const startDate = watch('date')

  // Compact two-column layout for the pop-up; regular layout elsewhere.
  const fieldCls = quick ? 'field field-sm' : 'field'
  const half = quick ? 'col-span-2 sm:col-span-1' : ''
  const full = quick ? 'col-span-2' : 'sm:col-span-2'
  const q = { small: quick }

  const aria = (name) => ({
    id: fid(name),
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${fid(name)}-error` : undefined,
  })

  const onSubmit = async (data) => {
    if (data.company) return // honeypot filled → bot
    delete data.company
    const waLink = enquiryWhatsappLink(data)
    try {
      const { sent } = await submitEnquiry(data)
      if (!sent) {
        // No backend configured: hand the enquiry straight to WhatsApp.
        window.open(waLink, '_blank', 'noopener')
        setStatus({ state: 'whatsapp', waLink })
      } else {
        setStatus({ state: 'sent', waLink })
      }
      reset({ ...defaults, passengers: '' })
    } catch (err) {
      setStatus({ state: 'error', message: err.message, waLink })
    }
  }

  return (
    <div className="relative">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className={quick ? "grid grid-cols-2 gap-x-3 gap-y-3.5 sm:gap-x-4 sm:gap-y-4" : "grid gap-5 sm:grid-cols-2"}>
        <Field {...q} className={half} label="Full name" id={fid('name')} required error={errors.name}>
          <input className={fieldCls} autoComplete="name" placeholder="Your name" {...aria('name')} {...register('name', { required: 'Please enter your name', minLength: { value: 2, message: 'Name looks too short' }, maxLength: 80 })} />
        </Field>
        <Field {...q} className={half} label="Mobile number" id={fid('phone')} required error={errors.phone} hint="10-digit Indian mobile number">
          <input
            className={fieldCls}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98XXXXXXXX"
            {...aria('phone')}
            {...register('phone', {
              required: 'Please enter your mobile number',
              setValueAs: (v) => v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''),
              pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit mobile number' },
            })}
          />
        </Field>
        {!quick && (
          <>
        <Field label="Email" id={fid('email')} error={errors.email} hint="Optional">
          <input className="field" type="email" autoComplete="email" placeholder="you@example.com" {...aria('email')} {...register('email', { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' } })} />
        </Field>
        <Field label="Trip type" id={fid('service')} error={errors.service}>
          <select className="field" {...aria('service')} {...register('service')}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
            <option>Other</option>
          </select>
        </Field>
          </>
        )}

        {!compact && (
          <>
            <Field {...q} className={half} label="Pick-up location" id={fid('pickup')} required error={errors.pickup}>
              <input className={fieldCls} placeholder="e.g. Kothrud, Pune" {...aria('pickup')} {...register('pickup', { required: 'Where should we pick you up?', maxLength: 120 })} />
            </Field>
            <Field {...q} className={half} label="Destination / package" id={fid('destination')} required error={errors.destination}>
              <input className={fieldCls} placeholder="e.g. Mahabaleshwar" {...aria('destination')} {...register('destination', { required: 'Where would you like to go?', maxLength: 160 })} />
            </Field>
            <Field {...q} label="Travel date" id={fid('date')} required error={errors.date}>
              <input className={fieldCls} type="date" min={minDate} {...aria('date')} {...register('date', { required: 'Choose your travel date', validate: (v) => v >= minDate || 'Date cannot be in the past' })} />
            </Field>
            {!quick && (
            <Field label="Return date" id={fid('returnDate')} error={errors.returnDate} hint="Leave empty for one-way / same day">
              <input className="field" type="date" min={startDate || minDate} {...aria('returnDate')} {...register('returnDate', { validate: (v) => !v || !startDate || v >= startDate || 'Return must be after the travel date' })} />
            </Field>
            )}
            <Field {...q} label="Passengers" id={fid('passengers')} required error={errors.passengers}>
              <input className={fieldCls} type="number" inputMode="numeric" min="1" max="500" placeholder="e.g. 12" {...aria('passengers')} {...register('passengers', { required: 'How many people are travelling?', min: { value: 1, message: 'At least 1 passenger' }, max: { value: 500, message: 'For more than 500, please call us' } })} />
            </Field>
            <Field {...q} className={full} label="Preferred vehicle" id={fid('vehicle')} error={errors.vehicle}>
              <select className={fieldCls} {...aria('vehicle')} {...register('vehicle')}>
                <option value="">Suggest the best option</option>
                {fleet.map((v) => (
                  <option key={v.id} value={v.name}>{`${v.name} (${v.seats})`}</option>
                ))}
              </select>
            </Field>
          </>
        )}

        {!quick && (
        <div className="sm:col-span-2">
          <Field label="Message" id={fid('message')} required={compact} error={errors.message}>
            <textarea
              rows={compact ? 5 : 4}
              className="field resize-y"
              placeholder={compact ? 'How can we help?' : 'Stops, timings, special requests…'}
              {...aria('message')}
              {...register('message', { ...(compact ? { required: 'Please write a short message' } : {}), maxLength: { value: 1500, message: 'Please keep it under 1500 characters' } })}
            />
          </Field>
        </div>
        )}

        {/* Honeypot: hidden from people, often filled by spam bots. */}
        <div className="hidden" aria-hidden="true">
          <label>
            Company <input tabIndex={-1} autoComplete="off" {...register('company')} />
          </label>
        </div>

        <div className={full}>
          <label className={`flex items-start gap-3 text-emerald/75 ${quick ? 'text-xs' : 'text-sm'}`}>
            <input type="checkbox" className={`shrink-0 accent-emerald ${quick ? 'mt-0.5 size-4' : 'mt-1 size-5'}`} {...register('consent', { required: 'Please accept to continue' })} aria-invalid={errors.consent ? 'true' : 'false'} />
            <span>
              {quick ? 'I agree to be contacted about this enquiry, as per the ' : `I agree that ${site.name} may contact me about this enquiry by phone or WhatsApp, as described in the `}
              <Link to="/privacy-policy" className="font-semibold text-emerald underline underline-offset-2">privacy policy</Link>.
            </span>
          </label>
          {errors.consent && <p role="alert" className="mt-1.5 text-xs font-medium text-amber">{errors.consent.message}</p>}
        </div>

        <div
          className={
            quick
              ? 'sticky bottom-0 z-10 col-span-2 -mx-5 border-t border-emerald/10 bg-ivory px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_24px_-12px_rgb(18_60_53/0.18)] sm:-mx-8 sm:px-8 sm:pb-4'
              : 'flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center'
          }
        >
          <Button type="submit" variant="emerald" size={quick ? 'md' : 'lg'} disabled={isSubmitting} className={quick ? 'w-full' : ''}>
            {isSubmitting ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
            {isSubmitting ? 'Sending…' : site.enquiryApi ? 'Send enquiry' : 'Send enquiry via WhatsApp'}
          </Button>
          {!quick && (
          <p className="text-xs text-emerald/55">
            Prefer to talk? Call <a href={site.phoneHref} className="font-semibold text-emerald underline underline-offset-2">{site.phoneDisplay}</a>
          </p>
          )}
        </div>
      </form>

      <AnimatePresence>
        {status.state !== 'idle' && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`${quick ? 'mt-4 mb-5' : 'mt-6'} flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center ${status.state === 'error' ? 'bg-amber/15' : 'bg-lime/40'}`}
          >
            {status.state === 'error' ? <TriangleAlert className="size-6 shrink-0 text-amber" aria-hidden /> : <CircleCheck className="size-6 shrink-0 text-emerald" aria-hidden />}
            <p className="flex-1 text-sm text-emerald">
              {status.state === 'sent' && 'Thank you! Your enquiry has reached Ayush Travels. We will call you back shortly with availability and a quote.'}
              {status.state === 'whatsapp' && 'WhatsApp has opened with your trip details — just press send. If it didn’t open, use the button.'}
              {status.state === 'error' && `We couldn’t send the form (${status.message}). Please send it on WhatsApp instead — your details are already filled in.`}
            </p>
            <Button href={status.waLink} variant={status.state === 'error' ? 'emerald' : 'outline'} size="sm">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
