import Layout from "../../components/Layout/Layout";
import { EmptyState, PageHeader } from "../../components/Common";

/**
 * No in-app notification inbox API exists.
 * SLA breach notifications are handled by backend email (SlaBreachScheduler).
 * Do not fabricate local notification records.
 */
function Notifications() {
  return (
    <Layout>
      <PageHeader
        title="Notifications"
        subtitle="In-app notification center"
      />

      <EmptyState
        title="No in-app notifications available"
        description="KEYSTONE does not expose an in-app notification inbox API. SLA breach alerts are emailed to Manager and Admin recipients by the backend scheduler."
        minHeight={320}
      />
    </Layout>
  );
}

export default Notifications;
