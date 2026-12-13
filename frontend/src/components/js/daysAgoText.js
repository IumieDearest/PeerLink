// daysAgoText - a normal function (not a component) that turns a number of days into words.
// The coordinator's pages use it to show when an application was sent.
//
// Examples: 0 -> 'today', 1 -> '1 day ago', 2 -> '2 days ago'
export default function daysAgoText(days) {
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  return days + ' days ago';
}
