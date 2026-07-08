export type ContactMessage = {
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

const mockMessages: ContactMessage[] = [];

export async function saveContactMessage(
  message: Omit<ContactMessage, "createdAt">
) {
  const saved = {
    ...message,
    createdAt: new Date().toISOString()
  };

  mockMessages.push(saved);

  // TODO: Persist in database or CRM and send notification email.
  return saved;
}
