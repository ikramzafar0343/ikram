export type Enquiry = { name: string; email: string; subject: string; message: string }
export type FieldErrors = Partial<Record<keyof Enquiry, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateEnquiry(e: Enquiry): FieldErrors {
  const errors: FieldErrors = {}
  if (e.name.length < 2) errors.name = 'Please tell me your name.'
  if (!EMAIL.test(e.email)) errors.email = 'That email doesn’t look right.'
  if (e.message.length < 10) errors.message = 'A sentence or two helps — at least 10 characters.'
  return errors
}
