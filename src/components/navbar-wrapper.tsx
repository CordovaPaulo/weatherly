'use client'

import { usePathname } from 'next/navigation';
import Navbar from '@/components/navbar';

export default function NavbarWrapper() {
    const currPage = usePathname();
    return <Navbar activePage={currPage} />;
}