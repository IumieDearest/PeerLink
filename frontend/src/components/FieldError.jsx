// FieldError - a red error message that goes right under a form field.
//
// Props:
//   id      = the id of this message. Use the same id in the field's aria-describedby,
//             so screen readers know which field the message belongs to.
//   message = the text to show. If it is empty, nothing shows.
//
// Example:
//   <input aria-describedby="email-error" ... />
//   <FieldError id="email-error" message={errors.email} />
export default function FieldError({ id, message }) {
  if (!message) return null; // no error, so show nothing

  return (
    // role="alert" tells screen readers to read the message as soon as it appears
    <p className="flex items-start gap-1 font-body-sm text-body-sm text-error" id={id} role="alert">
      <span aria-hidden="true" className="material-symbols-outlined mt-0.5 text-[18px]">error</span>
      {message}
    </p>
  );
}
