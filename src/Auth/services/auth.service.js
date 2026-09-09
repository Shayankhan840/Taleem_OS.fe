import env from '../../shared/env/url.js';


export async function signUpForm(payload) {
    try {
        const response = await fetch(`${env.Base_URL}signup`, {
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

export async function signInForm(payload) {
    try {
        const response = await fetch(`${env.Base_URL}signin`, {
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



export async function verifier(payload) {
    try {
        const response = await fetch(`${env.Base_URL}code`, {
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


export async function newCode(payload) {
    try {
        const response = await fetch(`${env.Base_URL}newCode`, {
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

