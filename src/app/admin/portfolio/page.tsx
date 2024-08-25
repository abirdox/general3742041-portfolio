'use client'

import { useState } from "react";
import { usePathname } from 'next/navigation'
import AdminPortfolioView from "@/views/admin/portfolio/admin-portfolio.view";
import { Col, Grid, Row } from "rsuite";

export default function Page() {

  const [viewRoute, setViewRoute] = useState('')

  const pathname = usePathname()



  return (
      <AdminPortfolioView />
  );
}
