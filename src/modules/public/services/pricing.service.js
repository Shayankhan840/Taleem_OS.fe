import env from '../../../shared/env/url.js';

export default async function getPricingCardDetails() {
    try {
        const response = await fetch(`${env.Base_URL}public/plan`, {
            method: "GET",  
            headers: {
                "Content-Type": "application/json"
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch pricing card details:", error);
        return null;
    }
}
