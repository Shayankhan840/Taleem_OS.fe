import env from '../../../shared/env/url.js';

export default async function getFinanceConatinersDetails() {
    try {
        const response = await fetch(`${env.Base_URL}public/finance`, {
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
        console.error("Failed to fetch fincance container details:", error);
        return null;
    }
}