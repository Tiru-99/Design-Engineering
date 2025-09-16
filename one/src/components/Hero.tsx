export default function Hero() {
    return (
        <>
            <div className=" my-40 w-full flex flex-col items-center">

                <div className="absolute inset-0">
                    <div className="absolute top-[-65vh] left-[5vw] w-[90vw] h-[100vh] rounded-full bg-gradient-to-b from-sky-500/60 to-transparent blur-3xl"></div>
                </div>

                {/* here bg clip is used to clip the background given to the text */}
                <h1 className="text-7xl font-bold tracking-tight max-w-2xl text-center bg-clip-text text-transparent bg-gradient-to-b
                 from-neutral-50 to-neutral-500 ">Unleash the power of intuitive finance </h1>
                <p className=" text-xl text-center max-w-2xl mt-10 text-neutral-400 selection:bg-white">
                    Say goodbye to the outdated financial tools.
                    Every small business owner, regardless of the background, can now manage their business like a pro.
                    Simple. Intuitive. And never boring.
                </p>

                <div className="">
                    <button className="mt-10 text-white  cursor-pointer relative border border-neutral-700 rounded-full px-4 py-2">
                        Join the waitlist
                        <div className="absolute inset-x-0 h-px bottom-0 bg-gradient-to-r from-trasparent via-sky-700 to-transparent"></div>
                    </button> </div>

            </div>
        </>
    )
}