import { Component, useEffect } from "react";
import { Button } from "../ui/Button.jsx";

/** Shown if a page still can't load after the automatic retries. */
export default class LoadError extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

function Fallback() {
  // Try again by itself as soon as the connection returns
  useEffect(() => {
    const reload = () => window.location.reload();
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, []);
  return (
    <div role="alert" className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 px-5 text-center">
      <p className="text-ink">This page couldn't load. Check your connection.</p>
      <Button variant="secondary" onClick={() => window.location.reload()}>Try again</Button>
    </div>
  );
}
