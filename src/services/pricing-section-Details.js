import Plan from '../enum/planEnum';
const card1 = {
    isPopular: false,
    heading: "Starter",
    plan:Plan.MIDTIER,
    price: "Rs 2,500",
    student: "Up to 150 students",
    details: {
        detail1: "Fees & attendance",
        detail2: "WhatsApp notifications",
        detail3: "Basic expense tracking"
    }
}

const card2 = {
    isPopular: true,
    plan:Plan.MIDTIRE,
    heading: "Growth",
    price: "Rs 5,000",
    type: "most popular",
    student: "Up to 400 students",
    details: {
        detail1: "Everything in Starter",
        detail2: "Results & report cards",
        detail3: "Financial dashboard & staf"
    }
}

const card3 = {
    isPopular: false,
    heading: "Professional",
    price: "Rs 10,000",
    student: "Unlimited students",
    details: {
        detail1: "Everything in Growth",
        detail2: "Inventory & timetable",
        detail3: "Govt. compliance reports"
    }
}
    
const cardDetails = [card1, card2, card3];
export default cardDetails;