export const metadata = { robots: { index: false, follow: false } }

export default function ReservationPage({ params }) {
  return <div>Reservation for {params.slug}</div>
}