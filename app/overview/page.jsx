"use client"
import React from 'react'
import SalesOverviewChart from '@/components/SalesOverviewChart'
import DataTable from '@/components/DataTable'
import Protected from '@/components/Protected'

export default function OverviewPage() {
  return (
    <Protected>
            <SalesOverviewChart />
            <DataTable />
    </Protected>
  )
}
