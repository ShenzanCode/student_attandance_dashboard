'use client';

import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import { GraduationCap, Hand, LayoutIcon, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';


const SideNave = () => {
  const { user } = useKindeBrowserClient();
  const path = usePathname();

  const menusList = [
    {
      id: 1,
      name: 'Dashboard',
      icon: LayoutIcon,
      path: '/',
    },
    {
      id: 2,
      name: 'Students',
      icon: GraduationCap,
      path: '/students',
    },
    {
      id: 3,
      name: 'Attendance',
      icon: Hand,
      path: '/attendance',
    },
    {
      id: 4,
      name: 'Settings',
      icon: Settings,
      path: '/settings',
    },
  ];

  useEffect(() => {
    console.log(path); // Useful for debugging
  }, [path]);

  return (
    <div className="border shadow-md h-screen pl-2 pt-3">
      <Image src="/logo.svg" alt="logo" width={180} height={50} />
      <hr />
      {menusList.map((menu) => (
        <Link key={menu.id} href={`/dashboard${menu.path}`} passHref>
          <div className="flex items-center gap-2 mt-3 cursor-pointer hover:bg-indigo-700 hover:text-white p-2 rounded-md">
            <menu.icon size={20} />
            <span className="text-sm font-semibold">{menu.name}</span>
          </div>
        </Link>
      ))}
      <div className="mt-5">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-indigo-300 hover:text-white p-2 rounded-md">
          <Image
            src={user?.picture || '/av.jpg'} // Fallback for user picture
            alt="user avatar"
            width={20}
            height={20}
            className="rounded-full"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold">
              {user?.given_name || 'User'} {user?.family_name || 'User'}
            </span>
            <span className="text-xs text-gray-500">{user?.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideNave;
