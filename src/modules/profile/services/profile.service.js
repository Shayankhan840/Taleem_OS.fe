import env from '../../../shared/env/url.js';

export async function updateUser(id,payload) {
    try {
        const response = await fetch(`${env.Base_URL}users/me/update`, {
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

export async function getUser() {
    try {
        const response = await fetch(`${env.Base_URL}users/user`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return await response.json();
    } catch (error) {

        console.error('Failed to submit contact form:', error);
        return;
    }
}

