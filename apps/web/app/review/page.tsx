import type { Metadata } from "next";
import { communityStudies } from "../../lib/community";
import { ReviewDesk } from "./review-desk";
import "./review.css";

export const metadata: Metadata = {
  title: "Review contributions",
  description: "Publisher review of AI research proposals, source notes and historical accounts.",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function ReviewPage() {
  return <div className="review-desk">
    <header>
      <p className="eyebrow">Mizan · Publisher access</p>
      <h1>Review contributions</h1>
    </header>
    <noscript>Enable JavaScript to sign in with a passkey and open the private queue.</noscript>
    <ReviewDesk studies={communityStudies}/>
  </div>;
}
