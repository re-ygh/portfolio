import { useSyncExternalStore, type ComponentProps } from "react";

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

// The static page can appear before the new language's scripts arrive.
// Buttons mounted later (e.g. after filtering) are interactive immediately.
export function ClientButton({ disabled, ...props }: ComponentProps<"button">) {
  const hydrated = useSyncExternalStore(subscribe, onClient, onServer);
  return <button type="button" {...props} disabled={!hydrated || disabled} />;
}
