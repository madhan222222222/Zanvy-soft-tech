
'use server';

import { z } from 'zod';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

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

  try {
    // =================================================================
    // TODO: Implement your Google Sheets API logic here.
    //
    // 1. Follow this guide to set up a service account and get credentials:
    //    https://theoephraim.github.io/node-google-spreadsheet/#/getting-started/authentication
    //
    // 2. Create a .env.local file in your project's root directory and add
    //    your service account credentials to it like this:
    //
    //    GOOGLE_SERVICE_ACCOUNT_EMAIL="your-service-account-email@...gserviceaccount.com"
    //    GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
    //
    // 3. Uncomment the code below and it should work.
    // =================================================================

    /*
    const serviceAccountAuth = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet('16OqDVdHOe09zVsQuwDAfvXcRcMruAyVHxJEND9gDIkE', serviceAccountAuth);

    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0]; // or use doc.sheetsById[id] or doc.sheetsByTitle[title]
    
    await sheet.addRow({
        Timestamp: new Date().toISOString(),
        Name: contactData.name,
        Email: contactData.email,
        Mobile: contactData.mobile,
        Course: contactData.course,
        Message: contactData.message,
    });
    */

    console.log('Simulating saving data:', contactData);

    return { message: 'Success! Your message has been sent.' };
  } catch (error) {
    console.error('Error saving to sheet:', error);
    return { message: 'Error: Could not save your message. Please try again later.' };
  }
}
