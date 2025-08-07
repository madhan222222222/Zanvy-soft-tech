
'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';
import { Timestamp } from 'firebase-admin/firestore';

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
  isSuccess?: boolean;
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
      isSuccess: false,
    };
  }

  const { name, email, mobile, course, message } = validatedFields.data;

  try {
    await adminDb.collection("contacts").add({
      name,
      email,
      phone: mobile,
      course,
      message,
      submittedAt: Timestamp.now(),
    });
    return { message: 'Success! Your message has been sent.', isSuccess: true };
  } catch (error) {
    console.error('Error adding document to Firestore: ', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { 
        message: `Error: Could not save your message. Please check server logs for details. Details: ${errorMessage}`,
        isSuccess: false,
    };
  }
}
