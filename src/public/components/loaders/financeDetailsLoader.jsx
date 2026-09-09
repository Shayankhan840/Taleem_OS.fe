const FinanceSkeleton = () => {
    return (
        <div className="w-full max-w-[450px] bg-white rounded-2xl border border-[#d9e2dd] p-3 sm:p-5">
            <div className="flex flex-col gap-2 animate-pulse">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    <div className="h-3 w-16 bg-gray-200 rounded"></div>
                </div>

                {/* Profit Card */}
                <div className="flex flex-col gap-2 bg-gray-200 rounded-2xl p-5">
                    <div className="h-3 w-32 bg-gray-300 rounded"></div>

                    <div className="h-7 w-44 bg-gray-300 rounded"></div>
                </div>

                {/* Fee & Expense Cards */}
                <div className="flex flex-col sm:flex-row gap-3">

                    {/* Fee */}
                    <div className="flex-1 bg-gray-100 rounded-2xl p-3 border border-gray-200">
                        <div className="h-3 w-24 bg-gray-200 rounded"></div>

                        <div className="h-5 w-32 bg-gray-200 rounded mt-2"></div>
                    </div>

                    {/* Expense */}
                    <div className="flex-1 bg-gray-100 rounded-2xl p-3 border border-gray-200">
                        <div className="h-3 w-28 bg-gray-200 rounded"></div>

                        <div className="h-5 w-32 bg-gray-200 rounded mt-2"></div>
                    </div>

                </div>

                {/* Chart */}
                <div className="border-b border-[#d9e2dd] pb-5">

                    <div className="h-3 w-52 bg-gray-200 rounded"></div>

                    <div className="flex items-end gap-2 h-24 mt-4">

                        <div className="flex-1 h-[52%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[68%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[44%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[86%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[62%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[76%] bg-gray-200 rounded"></div>
                        <div className="flex-1 h-[96%] bg-gray-200 rounded"></div>

                    </div>

                </div>

                {/* Status Cards */}
                <div className="flex flex-col gap-4">

                    {/* WhatsApp */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                        <div className="h-4 w-64 bg-gray-200 rounded"></div>

                        <div className="self-start sm:self-auto h-6 w-20 bg-gray-200 rounded-md"></div>

                    </div>

                    {/* Pending */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                        <div className="h-4 w-56 bg-gray-200 rounded"></div>

                        <div className="self-start sm:self-auto h-6 w-24 bg-gray-200 rounded-md"></div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default FinanceSkeleton;