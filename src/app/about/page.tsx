'use client'

import NavbarWrapper from "@/components/navbar-wrapper";
import Footer from "@/components/footer";

export default function About() {

    return (
        <main className='box-border min-h-screen bg-gray-900 flex flex-col scroll-smooth'>
            <NavbarWrapper />
            <section
                className="flex flex-col items-center justify-center flex-1 px-4 py-8 md:py-16"
                style={{
                    backgroundImage: "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.65)), url('/images/daniel-ramirez-q4TfWtnz_xw-unsplash.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="bg-gray-900 bg-opacity-60 rounded-lg p-6 md:p-12 max-w-2xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">About Weatherly</h1>
                    <p className="text-white text-base md:text-lg">
                        Weatherly is your go-to app for real-time weather updates. Whether you're planning your day or just curious about the weather, we've got you covered with accurate and up-to-date information.
                    </p>
                </div>
            </section>
            <Footer />
        </main>
    );
}