'use client'

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Tab = {
    step: number;
    label: string;
    path: string;
};

type TabsLinkProps = {
    tabs: Tab[];
};

const TabsLink: React.FC<TabsLinkProps> = ({ tabs }) => {
    const pathname = usePathname();

    return (
        <div className="space-x-4 flex overflow-x-auto w-full mb-4">
            {tabs.map((tab) => (
                <Link href={tab.path} key={tab.step}>
                    <p className={`px-6 py-2 ${pathname === tab.path ? 'bg-black text-white' : 'bg-gray-200 text-gray-700'} rounded-lg`}>
                        {/* {tab.step}. */} {tab.label}
                    </p>
                </Link>
            ))}
        </div>
    );
};

export default TabsLink;
