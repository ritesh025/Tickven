import React from 'react';
import Link from "next/link";
import Image from "next/image";
import NavItems from "@/components/NavItems";
import UserDropDown from "@/components/UserDropDown";
import {searchStocks} from "@/lib/actions/finnhub.actions";

const Header = async ({user} : {user: User}) => {
    const initialStocks = await searchStocks();
    return (
        <header className='sticky top-0 header'>
            <div className='container header-wrapper'>
                <Link href='/'>
                    <Image src='/assets/icons/logo.png' alt='logo' width={140} height={35} className='h-9 w-auto cursor-pointer' />
                </Link>
                <nav className='hidden sm:block'>
                    {/* Navitems */}
                    <NavItems initialStocks={initialStocks} />


                </nav>
                {/* User Dropdown */}
                <UserDropDown user={user} initialStocks={initialStocks} />
            </div>
        </header>
    )
}
export default Header
