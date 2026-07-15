import type { Metadata } from 'next';
import EventsClient from './EventsClient';

export const metadata: Metadata = {
  title: 'Events & Gallery | Kalika Tuition',
  description: 'Stay updated with our latest campaigns, upcoming parent meets, workshops, and scholarship announcements at Kalika Tuition.',
};

export default function EventsPage() {
  return <EventsClient />;
}
