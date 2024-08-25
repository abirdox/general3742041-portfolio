'use client'

import AdminContactFeature from '@/features/contact/admin.contact.feature';
import DefaultBasicHomeFeature from '@/features/home/default.home.feature';
import { usePathname, useParams } from 'next/navigation'
import { ReactNode, useEffect, useState } from 'react';

export default function AdminView() {

  const [hash, setHash] = useState('')

  window.addEventListener("hashchange", () => {
    setHash(window.location.hash)
  });

  if (hash == '') return <DefaultBasicHomeFeature />
  else if (hash == '#dashboard') return <DefaultBasicHomeFeature />
  else if (hash == '#experience') return <DefaultBasicHomeFeature />
  else if (hash == '#project') return <DefaultBasicHomeFeature />
  else if (hash == '#content') return <DefaultBasicHomeFeature />
  else if (hash == '#basic-info') return <DefaultBasicHomeFeature />
  else if (hash == '#platform') return <DefaultBasicHomeFeature />
  else if (hash == '#skill') return <DefaultBasicHomeFeature />
  else if (hash == '#skill-type') return <DefaultBasicHomeFeature />
  else if (hash == '#stack') return <DefaultBasicHomeFeature />
  else return <DefaultBasicHomeFeature />
}
