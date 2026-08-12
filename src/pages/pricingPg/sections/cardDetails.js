const card1 = {
    isPremium: false,
    heading: "starter",
    price: "Rs 2500",
    student: "Up to 150 students",
    details: {
        detail1: "Fees & attendance",
        detail2: "WhatsApp notifications",
        detail3: "Basic expense tracking"
    }
}
const card2 = {
    isPremium: true,
    heading: "Growth",
    price: "Rs 5000",
    type: "most popular",
    student: "Up to 400 students",
    details: {
        detail1: "Everything in Starter",
        detail2: "Results & report cards",
        detail3: "Financial dashboard & staf"
    }
}
const card3 = {
    isPremium: false,
    heading: "professional",
    price: "Rs 10000",
    student: "Unlimited students",
    details: {
        detail1: "Everything in Growth",
        detail2: "Inventory & timetable",
        detail3: "Govt. compliance reports"
    }
}

const cardDetails = [card1, card2, card3];
export default cardDetails;