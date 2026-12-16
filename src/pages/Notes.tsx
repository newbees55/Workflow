import { PageHeader } from '@/components/shared/PageHeader';
import { PhaseNotice } from '@/components/shared/PhaseNotice';

export default function Notes() {
  return (
    <>
      <PageHeader title="My Notes" subtitle="Personal notes linked to projects and OPs" />
      <PhaseNotice module="My Notes" phase={3} />
    </>
  );
}
