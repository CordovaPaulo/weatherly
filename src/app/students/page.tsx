'use client';

import NavbarWrapper from "@/components/navbar-wrapper";
import Footer from "@/components/footer";
import { useRouter } from "next/navigation";

export default function StudentsPage() {
    const router = useRouter();
    const handleClick = () => {
        router.replace('/');
    }
    return (
        <main className='box-border min-h-screen bg-gray-900 flex flex-col scroll-smooth'>
            <NavbarWrapper />
            <div className="flex flex-col items-center mt-10">
                <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Students Page</h1>
                <button
                    className="mt-4 p-2 bg-sky-500 text-white rounded-md hover:bg-sky-600 w-2xs"
                    onClick={handleClick}
                >
                    Go to home
                </button>
            </div>
            <Footer />
        </main>
    )
}