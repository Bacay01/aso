// The store is a normal responsive website: phones, tablets, laptops and big screens each
// get their own layout inside the pages themselves.
export default function AppShell({ children }) {
  return <div className="min-h-dvh overflow-x-clip">{children}</div>;
}
