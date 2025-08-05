
'use server';

import { z } from 'zod';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { config } from 'dotenv';

config();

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

  const contactData = validatedFields.data;

  const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY } = process.env;

  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    console.error('Google credentials are not set in environment variables.');
    return { message: 'Error: Server configuration is incomplete. Please contact support.' };
  }

  try {
    const serviceAccountAuth = new JWT({
      email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet('16OqDVdHOe09zVsQuwDAfvXcRcMruAyVHxJEND9gDIkE', serviceAccountAuth);

    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0]; 
    
    await sheet.addRow({
        Timestamp: new Date().toISOString(),
        Name: contactData.name,
        Email: contactData.email,
        Mobile: contactData.mobile,
        Course: contactData.course,
        Message: contactData.message,
    });

    return { message: 'Success! Your message has been sent.' };
  } catch (error) {
    console.error('Error saving to sheet:', error);
    return { message: 'Error: Could not save your message. Please try again later.' };
  }
}
