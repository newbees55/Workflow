import { PageHeader } from '@/components/shared/PageHeader';
import { PhaseNotice } from '@/components/shared/PhaseNotice';

export default function Tasks() {
  return (
    <>
      <PageHeader title="Tasks" subtitle="List and Kanban views" />
      <PhaseNotice module="Task management" phase={3} />
    </>
  );
}
