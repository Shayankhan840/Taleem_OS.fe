import React from "react";
import Button from "../../shared/components/button";
import FincanceDetailsloader from '../../components/loaders/financeDetailsLoader.jsx'
import { useState, useEffect } from 'react';
import getfinanceContainerDetails from '../../services/finaceContainer.service.js'
const Home = () => {
  const [isLoading, setisLoading] = useState(true);
  const [Card, setCard] = useState(null);
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getfinanceContainerDetails();
        if (data) {
          setCard(data);
        } else {
          setError("Could not load pricing information.");
        }
      } catch (err) {
        setError("An error occurred while fetching pricing.");
      } finally {
        setisLoading(false);
      }
    }

    fetchData();
  }, []);


  const cubicBg =
    "repeating-linear-gradient(45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px) rgb(247, 249, 248)";

  return (
    <div
      className="w-fit  h-fit bg-white border-b border-gray-200 flex justify-center items-center px-4 sm:w-full sm:px-6 sm:min-h-screen lg:px-8 py-18"
      style={{ background: cubicBg }}
    >
      <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-25 w-full max-w-[1200px]">


        <div className="flex flex-col justify-between gap-3  w-full max-w-[600px]">


          <div>
            <span className=" text-xs sm:text-sm font-medium bg-white text-[#046a44] px-3 py-1 rounded-md border border-[#d9e2dd]">
              For private academies with 50–300 students
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-tight text-[#0B1F17]">
            Know if your academy is actually making money
          </h1>

          {/* Paragraph */}
          <p className="text-base sm:text-lg text-[#4f5f57] font-medium leading-7">
            Fees in, expenses out, students, results and WhatsApp reminders
            to parents — one system that runs your whole academy and shows
            your real profit at the end of every month.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              text="Book a Free Demo"
              className="home-btn w-full sm:w-auto"
            />

            <Button
              text="Login to portal"
              className="home-login-btn w-full sm:w-auto"
            />
          </div>

          {/* Features */}
          <div className="flex flex-col gap-4">

            {/* Feature 1 */}
            <div className="flex items-center gap-3">
              <div className="bg-[#e3f1e9] p-1 rounded-sm">
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              </div>

              <span className="text-sm sm:text-base lg:text-lg font-medium text-[#0B1F17]">
                WhatsApp reminders to parents in Urdu
              </span>
            </div>

            {/* Feature 2 */}
            <div className="flex items-center gap-3">
              <div className="bg-[#e3f1e9] p-1 rounded-sm">
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              </div>

              <span className="text-sm sm:text-base lg:text-lg font-medium text-[#0B1F17]">
                Every rupee in and out, tracked
              </span>
            </div>

            {/* Feature 3 */}
            <div className="flex items-center gap-3">
              <div className="bg-[#e3f1e9] p-1 rounded-sm">
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              </div>

              <span className="text-sm sm:text-base lg:text-lg font-medium text-[#0B1F17]">
                We visit and set it up for you
              </span>
            </div>

          </div>
        </div>

        {/* Dashboard Card Starts Here */}
        {isLoading ? (<FincanceDetailsloader />) : (<div
          className="w-full max-w-[450px] bg-white rounded-2xl border border-[#d9e2dd] p-3 sm:p-5">
          <div className="flex flex-col gap-2">

            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#06231A]">
                Academy Finance
              </span>

              <span className="text-[#4f5f57] text-xs">
                July 2026
              </span>
            </div>

            {/* Profit Card */}
            <div className="flex flex-col gap-2 bg-[#046A44] rounded-2xl p-5">
              <span className="text-sm text-white/80">
                Net profit this month
              </span>

              <span className="text-2xl font-bold text-white">
                {Card.monthProfit}
              </span>
            </div>

            {/* Fee & Expense Cards */}
            <div className="flex flex-col sm:flex-row gap-3">

              <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-3 border border-[#d9e2dd]">
                <span className="text-sm text-[#4f5f57]">
                  Fee collected
                </span>

                <p className="text-lg font-bold text-[#06231A] mt-1">
                  {Card.feeCollected}
                </p>
              </div>

              <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-3 border border-[#d9e2dd]">
                <span className="text-sm text-[#4f5f57]">
                  Total expenses
                </span>

                <p className="text-lg font-bold text-[#06231A] mt-1">
                  {Card.totalExpense}
                </p>
              </div>

            </div>

            {/* Chart */}
            <div className="border-b border-[#d9e2dd] pb-5">

              <span className="text-sm text-[#4f5f57]">
                Collection vs Expenses - Last 7 Months
              </span>

              <div className="flex items-end gap-2 h-24 mt-4">

                <div className="flex-1 h-[52%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[68%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[44%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[86%] bg-[#046A44] rounded"></div>
                <div className="flex-1 h-[62%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[76%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[96%] bg-[#046A44] rounded"></div>

              </div>

            </div>

            {/* Status Cards */}
            <div className="flex flex-col gap-4">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <span className="text-sm font-bold text-[#0B1F17]">
                  Fee reminders sent on WhatsApp
                </span>

                <span className="self-start sm:self-auto bg-[#e3f1e9] text-[#046A44] text-xs font-bold px-3 py-1 rounded-md">
                  112 Sent
                </span>

              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                <span className="text-sm font-bold text-[#0B1F17]">
                  Defaulters past 15 days
                </span>

                <span className="self-start sm:self-auto bg-[#faf0d8] text-[#b8860b] text-xs font-bold px-3 py-1 rounded-md">
                  9 Pending
                </span>

              </div>

            </div>

          </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default Home;