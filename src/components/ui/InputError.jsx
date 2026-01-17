export default function InputError({ error }) {
  if (!error) return null;
  return <p style={{ color: 'red', fontSize: 12 }}>{error.message}</p>;
}
