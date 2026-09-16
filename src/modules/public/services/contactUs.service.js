import env from '../../../shared/env/url.js';

export default async function contactUsForm(payload) {
    try {
        const response = await fetch(`${env.Base_URL}contact/contacts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch(error) {
        
        console.error('Failed to submit contact form:', error);
        return;
    }
}

