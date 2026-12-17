import { DashboardReviewDrawer } from "@/components/dashboard-review-drawer";
import TransactionReviewPage from "../../../review-queue/[transactionId]/page";

export default function InterceptedTransactionReview(
  props: Parameters<typeof TransactionReviewPage>[0],
) {
  return (
    <DashboardReviewDrawer>
      <TransactionReviewPage {...props} />
    </DashboardReviewDrawer>
  );
}
