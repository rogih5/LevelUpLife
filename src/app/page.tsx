import { redirect } from 'next/navigation';

export default function HomePage() {
  // For this prototype, we assume the user is logged in and redirect to the dashboard.
  // In a real app, you would have logic here to check for an active session.
  redirect('/dashboard');
}
