'use client'

import AdminView from "@/views/admin/admin.view";
import { useState } from "react";
import { usePathname } from 'next/navigation'

export default function Home() {

  const [viewRoute, setViewRoute] = useState('')

  const pathname = usePathname()



  return (
    <>
      <AdminView />
      <p>Current pathname: {pathname}</p>
    </>
  );
}
