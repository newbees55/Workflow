import { PageHeader } from '@/components/shared/PageHeader';
import { PhaseNotice } from '@/components/shared/PhaseNotice';

export default function Calendar() {
  return (
    <>
      <PageHeader title="Calendar" subtitle="Daily work log" />
      <PhaseNotice module="The calendar and daily work log" phase={3} />
    </>
  );
}
