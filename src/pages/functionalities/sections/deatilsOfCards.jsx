import React from 'react'

const icon1 = () => (
    <svg data-dc-tpl="159" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path data-dc-tpl="160" d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.3-3.4A7.96 7.96 0 0 1 4 12Z"></path>
        <path data-dc-tpl="161" d="M8.5 11h7M8.5 14h5"></path>
    </svg>
)

const icon2 = () => (
    <svg data-dc-tpl="166" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path data-dc-tpl="167" d="M3 17V7M8 17v-6M13 17v-9M18 17v-4"></path>
        <path data-dc-tpl="168" d="M3 20h18"></path>
    </svg>
)

const icon3 = () => (
    <svg data-dc-tpl="173" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect data-dc-tpl="174" x="3" y="6" width="18" height="13" rx="2"></rect>
        <path data-dc-tpl="175" d="M3 10h18"></path>
        <circle data-dc-tpl="176" cx="16" cy="14" r="1.4"></circle>
    </svg>
)

const icon4 = () => (
    <svg data-dc-tpl="181" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path data-dc-tpl="182" d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"></path>
        <path data-dc-tpl="183" d="M15 3v4h4"></path>
        <path data-dc-tpl="184" d="M9 13h6M9 16.5h4"></path>
    </svg>
)

const icon5 = () => (
    <svg data-dc-tpl="189" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect data-dc-tpl="190" x="6" y="2.5" width="12" height="19" rx="2.5"></rect>
        <path data-dc-tpl="191" d="M10.5 18.5h3"></path>
        <path data-dc-tpl="192" d="M9.5 9.5l1.6 1.6L15 7.5"></path>
    </svg>
)

const icon6 = () => (
    <svg data-dc-tpl="197" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle data-dc-tpl="198" cx="8" cy="8" r="3"></circle>
        <circle data-dc-tpl="199" cx="17" cy="8" r="2.6"></circle>
        <path data-dc-tpl="200" d="M3 20c0-3 2.5-5 5-5s5 2 5 5"></path>
        <path data-dc-tpl="201" d="M14.5 15.2c2.3.3 4.5 2 4.5 4.8"></path>
    </svg>
)

const card1 = {
    heading: "WhatsApp Notifications",
    para: "Fee reminders, absence alerts, results and exam schedules go straight to parents on WhatsApp, in Urdu.",
    icon: icon1
}

const card2 = {
    heading: "Financial Dashboard",
    para: "Fees collected, expenses by category, net profit or loss, collection rate and cost per student in one view.",
    icon: icon2
}

const card3 = {
    heading: "Flexible Fee Management",
    para: "Partial payments, installments, carried-forward dues, sibling discounts, scholarships and late fines — handled.",
    icon: icon3
}

const card4 = {
    heading: "Results & Report Cards",
    para: "Enter marks once; report cards generate in Urdu and English in the BISE DG Khan format.",
    icon: icon4
}

const card5 = {
    heading: "Attendance on Phone",
    para: "Teachers mark attendance in the phone browser — no app to install. Absent parents get a WhatsApp message the same day.",
    icon: icon5
}

const card6 = {
    heading: "Staff, Expenses & Inventory",
    para: "Salaries and payslips, receipt photos against every expense, and a record of furniture, books and equipment.",
    icon: icon6
} 

const cardDetails = [card1, card2, card3, card4, card5, card6]

export default cardDetails
