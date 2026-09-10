export async function mailer(payload) {
    try {
        const response = await fetch(`${env.Base_URL}mail`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch (error) {
        console.error('Failed to submit contact form:', error);
        return;
    }
}