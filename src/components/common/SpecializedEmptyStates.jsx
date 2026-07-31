import React, { memo } from "react";
import {
  Inbox,
  Search,
  Bell,
  MessageSquare,
  Utensils,
  Truck,
} from "lucide-react";
import EmptyStateCard from "./EmptyStateCard";

const NoDataCard = memo(function NoDataCard({
  title = "No Data Available",
  description = "No items have been registered yet.",
  onAction,
  actionText,
}) {
  return (
    <EmptyStateCard
      icon={Inbox}
      title={title}
      description={description}
      onAction={onAction}
      actionText={actionText}
    />
  );
});

NoDataCard.displayName = "NoDataCard";

const NoSearchResultsCard = memo(function NoSearchResultsCard({
  query = "",
}) {
  return (
    <EmptyStateCard
      icon={Search}
      title="No Search Results Found"
      description={
        query
          ? `No matching records found for "${query}". Try searching with different keywords.`
          : "No search results match your criteria."
      }
    />
  );
});

NoSearchResultsCard.displayName = "NoSearchResultsCard";

const NoNotificationsCard = memo(function NoNotificationsCard() {
  return (
    <EmptyStateCard
      icon={Bell}
      title="All Caught Up!"
      description="You have zero unread notifications. Check back later for new mission updates."
    />
  );
});

NoNotificationsCard.displayName = "NoNotificationsCard";

const NoMessagesCard = memo(function NoMessagesCard() {
  return (
    <EmptyStateCard
      icon={MessageSquare}
      title="No Active Conversations"
      description="Start a chat with an NGO or volunteer to communicate directly regarding rescues."
    />
  );
});

NoMessagesCard.displayName = "NoMessagesCard";

const NoDonationsCard = memo(function NoDonationsCard({
  onDonate,
}) {
  return (
    <EmptyStateCard
      icon={Utensils}
      title="No Surplus Donations Yet"
      description="List surplus food from your kitchen or event to prevent food waste."
      onAction={onDonate}
      actionText="Donate Surplus Food"
    />
  );
});

NoDonationsCard.displayName = "NoDonationsCard";

const NoMissionsCard = memo(function NoMissionsCard({
  onExplore,
}) {
  return (
    <EmptyStateCard
      icon={Truck}
      title="No Active Missions"
      description="There are currently no active rescue missions assigned to your account."
      onAction={onExplore}
      actionText="Explore Missions"
    />
  );
});

NoMissionsCard.displayName = "NoMissionsCard";

export {
  NoDataCard,
  NoSearchResultsCard,
  NoNotificationsCard,
  NoMessagesCard,
  NoDonationsCard,
  NoMissionsCard,
};