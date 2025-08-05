
'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  mobile: z.string().regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit mobile number.' }),
  course: z.string({ required_error: 'Please select a course.' }).min(1, { message: 'Please select a course.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    mobile?: string[];
    course?: string[];
    message?: string[];
  } | null;
};

export async function saveContactMessage(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    mobile: formData.get('mobile'),
    course: formData.get('course'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Error: Please check the form fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, mobile, course, message } = validatedFields.data;
  const webAppUrl = process.env.APPS_SCRIPT_WEB_APP_URL;

  if (!webAppUrl) {
    console.error('Google Apps Script Web App URL is not set in environment variables.');
    return { message: 'Error: Server configuration is incomplete. Please contact support.' };
  }

  try {
    const response = await fetch(webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: mobile, // Matching the field in your Apps Script
        course,
        message,
      }),
    });

    const result = await response.json();

    if (result.result !== 'Success') {
      console.error('Error from Apps Script:', result);
      throw new Error('The script returned an error.');
    }

    return { message: 'Success! Your message has been sent.' };
  } catch (error) {
    console.error('Error sending data to Apps Script:', error);
    return { message: 'Error: Could not save your message. Please try again later.' };
  }
}
