import env from '../env/url';

export default async function contactUsForm(payload) {
    try {
        const response = await fetch(`${env.Base_URL}contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Failed to submit contact form:', error);
        return null;
    }
}