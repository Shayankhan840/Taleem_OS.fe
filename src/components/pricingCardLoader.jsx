const CardsLoader = () => {
    return (
        <div className="w-full animate-pulse">

            <div
                className="flex flex-col justify-between h-full w-full rounded-2xl border border-[#d9e2dd] px-6 py-8 gap-4 bg-white"
            >

                
                <div className="flex justify-between items-start gap-2">
                    <div className="h-5 w-32 bg-gray-200 rounded"></div>

                    
                    <div className="h-6 w-16 bg-gray-200 rounded-md"></div>
                </div>

               
                <div className="flex items-end gap-2">
                    <div className="h-10 w-32 bg-gray-200 rounded"></div>
                    <div className="h-4 w-12 bg-gray-200 rounded mb-1"></div>
                </div>

                
                <div className="h-4 w-40 bg-gray-200 rounded"></div>

               
                <div className="flex flex-col gap-3">

                    <div className="h-4 w-full bg-gray-200 rounded"></div>

                    <div className="h-4 w-[90%] bg-gray-200 rounded"></div>

                    <div className="h-4 w-[75%] bg-gray-200 rounded"></div>

                </div>

                
                <div className="h-10 w-full bg-gray-200 rounded-md"></div>

            </div>

        </div>
    );
};

export default CardsLoader;