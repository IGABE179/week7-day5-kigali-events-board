// Pattern 4: calculate the JSX in a variable when there are several conditions
export default function SeatsNotice({ seats }) {
  let notice

  if (seats === 0) {
    notice = <span className="font-semibold text-red-600">Fully booked</span>
  } else if (seats < 5) {
    notice = <span className="font-semibold text-amber-600">Only {seats} seats left</span>
  } else {
    notice = <span className="font-semibold text-green-700">{seats} seats left</span>
  }

  return <p className="mt-2 text-sm">{notice}</p>
}