import { PageHeader } from '@/components/shared/PageHeader';
import { PhaseNotice } from '@/components/shared/PhaseNotice';

export default function Reports() {
  return (
    <>
      <PageHeader title="Reports" subtitle="Progress, tracking, comments and work summaries" />
      <PhaseNotice module="Reports and export" phase={4} />
    </>
  );
}
