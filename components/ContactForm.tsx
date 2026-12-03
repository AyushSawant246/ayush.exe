'use client'

import { Send } from 'lucide-react'
import { useActionState } from 'react'
import { type ContactState, sendMessage } from '@/app/actions/contact'
import { cn } from '@/lib/utils'

const initialState: ContactState = { status: 'idle', message: '' }

const inputClass =
  'w-full border border-primary/50 bg-background/70 px-3 py-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 focus:border-accent focus:shadow-[0_0_16px_-4px_rgb(255_36_184/0.7)] aria-[invalid=true]:border-accent'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="font-mono text-xs text-accent">
      {`! ${message}`}
    </p>
  )
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState)

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="font-mono text-[11px] tracking-[0.25em] text-electric">
            {'NAME'}
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Ada Lovelace"
            defaultValue={state.fields?.name}
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={state.errors?.name ? 'name-error' : undefined}
            className={inputClass}
          />
          <FieldError id="name-error" message={state.errors?.name} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="font-mono text-[11px] tracking-[0.25em] text-electric">
            {'EMAIL'}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@domain.com"
            defaultValue={state.fields?.email}
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? 'email-error' : undefined}
            className={inputClass}
          />
          <FieldError id="email-error" message={state.errors?.email} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-mono text-[11px] tracking-[0.25em] text-electric">
          {'MESSAGE'}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about the project, collaboration or idea..."
          defaultValue={state.fields?.message}
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={state.errors?.message ? 'message-error' : undefined}
          className={cn(inputClass, 'resize-y')}
        />
        <FieldError id="message-error" message={state.errors?.message} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center justify-center gap-3 border border-accent bg-accent px-6 py-3 font-mono text-xs font-bold tracking-[0.25em] text-accent-foreground transition-[background-color,color,box-shadow] hover:bg-transparent hover:text-accent hover:shadow-[0_0_24px_-4px_rgb(255_36_184/0.8)] disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? 'TRANSMITTING...' : 'SEND TRANSMISSION'}
          <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            'font-mono text-xs leading-relaxed',
            state.status === 'success' ? 'text-electric' : 'text-accent',
          )}
        >
          {state.message}
        </p>
      </div>
    </form>
  )
}
