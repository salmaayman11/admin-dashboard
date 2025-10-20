"use client"
import React from 'react'
import SalesOverviewChart from '@/components/SalesOverviewChart'
import DataTable from '@/components/DataTable'
import dynamic from "next/dynamic";

const Protected = dynamic(() => import("@/components/Protected"), { ssr: false });

export default function OverviewPage() {
  return (
    <Protected>
            <SalesOverviewChart />
            <DataTable />
    </Protected>
  )
}
