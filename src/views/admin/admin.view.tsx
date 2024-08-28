'use client'

import AdminContactFeature from '@/features/contact/admin.contact.feature';
import AdminContentFeature from '@/features/content/admin.content.feature';
import AdminDashboardFeature from '@/features/dashboard/admin.dashboard.feature';
import AdminExperienceFeature from '@/features/experience/admin.experience.feature';
import AdminProjectFeature from '@/features/project/admin.project.feature';
import AdminServiceFeature from '@/features/service/admin.service.feature';
import { usePathname, useParams } from 'next/navigation'
import { ReactNode, useEffect, useState } from 'react';

export default function AdminView() {

  const [hash, setHash] = useState('')

  window.addEventListener("hashchange", () => {
    setHash(window.location.hash)
  });

  useEffect(() => {
    setHash(window.location.hash)
  }, [window.location.hash])

  if (hash == '') return <AdminDashboardFeature />
  else if (hash == '#dashboard') return <AdminDashboardFeature />
  else if (hash == '#service') return <AdminServiceFeature />
  else if (hash == '#experience') return <AdminExperienceFeature />
  else if (hash == '#project') return <AdminProjectFeature />
  else if (hash == '#content') return <AdminContentFeature />
  else if (hash == '#contact') return <AdminContactFeature />
  else if (hash == '#platform') return <AdminDashboardFeature />
  else if (hash == '#skill') return <AdminDashboardFeature />
  else if (hash == '#skill-type') return <AdminDashboardFeature />
  else if (hash == '#stack') return <AdminDashboardFeature />
  else return <AdminDashboardFeature />
}
