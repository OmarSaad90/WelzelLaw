import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { PAGE_SEO } from '@/data/seo'
import { buildMetadata } from '@/lib/metadata'
import ServiceFees from '@/views/ServiceFees'

export const metadata: Metadata = buildMetadata(PAGE_SEO.serviceFees)

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: 'Home', href: '/' }, { name: 'Service Fees', href: '/service-fees' }]} />
      <ServiceFees />
    </>
  )
}
