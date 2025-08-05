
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

  const contactData = validatedFields.data;

  try {
    // =================================================================
    // TODO: Implement your Google Sheets API logic here.
    //
    // 1. You will need to install a library like 'googleapis' or 'google-spreadsheet'.
    //    `npm install google-spreadsheet`
    //
    // 2. You will need to set up a Google Cloud project with the Sheets API
    //    enabled and create service account credentials. Store these credentials
    //    securely, for example, in environment variables (.env.local).
    //
    // 3. Use the library and your credentials to authenticate and append
    //    the `contactData` to your spreadsheet.
    //
    // Example (using 'google-spreadsheet'):
    /*
    const { GoogleSpreadsheet } = require('google-spreadsheet');
    const creds = require('./your-service-account-creds.json'); // Or load from env vars

    const doc = new GoogleSpreadsheet('YOUR_SHEET_ID_HERE');
    await doc.useServiceAccountAuth(creds);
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
    */
    // =================================================================

    console.log('Simulating saving data:', contactData);

    return { message: 'Success! Your message has been sent.' };
  } catch (error) {
    console.error('Error saving to sheet:', error);
    return { message: 'Error: Could not save your message. Please try again later.' };
  }
}
