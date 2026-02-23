import CampaignForm from '@/components/features/campaign-form';
import CampaignTable from '@/components/features/campaign-table';
import { Suspense } from 'react';

export default function Campaigns() {
  return (
    <main className="max-w-6xl mx-auto space-y-8 pb-10">
      <Suspense>
        <div className='grid grid-cols-12 gap-6'>
          <CampaignForm className='col-span-12 lg:col-span-3' />
          <CampaignTable className='col-span-12 lg:col-span-9' />
        </div>
      </Suspense>
    </main>
  );
}