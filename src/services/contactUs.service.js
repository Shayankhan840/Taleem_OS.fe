import env from '../env/url';

export default async function contactUsForm(payload) {
    try {
        const response = await fetch(`${env.Base_URL}contacts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        return await response.json();
    } catch(error) {
        // console.log("shayan")
        // console.log(Error);
        console.error('Failed to submit contact form:', error);
        return;
    }
}

