import LeadForm from '@/components/features/lead-form';
import LeadTable from '@/components/features/lead-table';
import { Suspense } from 'react';

export default function Leads() {
  return (
    <main className="max-w-6xl mx-auto space-y-8 pb-10">
      <Suspense>
        <div className='grid grid-cols-12 gap-6'>
          <LeadForm className='col-span-12 lg:col-span-3' />
          <LeadTable className='col-span-12 lg:col-span-9' />
        </div>
      </Suspense>
    </main>
  );
}