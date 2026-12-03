'use server'

import { z } from 'zod'

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(80, 'Name is too long.'),
  email: z.string().trim().max(120, 'Email is too long.').email('Enter a valid email address.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(2000, 'Message must be under 2000 characters.'),
})

type Field = 'name' | 'email' | 'message'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Partial<Record<Field, string>>
  fields?: Partial<Record<Field, string>>
}

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get('company') ?? '').length > 0) {
    return { status: 'success', message: 'Transmission received.' }
  }

  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    message: String(formData.get('message') ?? ''),
  }
  const result = ContactSchema.safeParse(raw)

  if (!result.success) {
    const fieldErrors = z.flattenError(result.error).fieldErrors
    return {
      status: 'error',
      message: 'Transmission failed. Check the highlighted fields.',
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      },
      fields: raw,
    }
  }

  // Connect an email provider (e.g. Resend) here to deliver messages to your inbox.
  console.log('[contact] transmission received', {
    name: result.data.name,
    email: result.data.email,
    length: result.data.message.length,
  })

  return {
    status: 'success',
    message: `Transmission received. Thanks, ${result.data.name} — I'll get back to you soon.`,
  }
}
