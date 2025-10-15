import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateContactForm(data: any): { valid: boolean; error?: string } {
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (data.name.trim().length > 100) {
    return { valid: false, error: 'Name must be less than 100 characters' };
  }

  if (!data.email || typeof data.email !== 'string' || !validateEmail(data.email)) {
    return { valid: false, error: 'Valid email is required' };
  }

  if (data.company && typeof data.company === 'string' && data.company.length > 100) {
    return { valid: false, error: 'Company name must be less than 100 characters' };
  }

  if (!data.message || typeof data.message !== 'string' || data.message.trim().length === 0) {
    return { valid: false, error: 'Message is required' };
  }

  if (data.message.trim().length < 10) {
    return { valid: false, error: 'Message must be at least 10 characters' };
  }

  if (data.message.trim().length > 1000) {
    return { valid: false, error: 'Message must be less than 1000 characters' };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validation = validateContactForm(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    const formData: ContactFormData = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      company: body.company?.trim() || undefined,
      message: body.message.trim(),
    };

    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      ...formData,
    };

    console.log('Contact form submission:', JSON.stringify(logEntry, null, 2));

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your message. We will get back to you soon!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
