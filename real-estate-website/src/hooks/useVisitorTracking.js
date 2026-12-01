
import { useEffect } from "react";
import { sendVisitorActivity } from "../utils/visitorTracking";

function useVisitorTracking() {
  useEffect(() => {
    let lastSentTime = Date.now();

    // Track time spent
    const sendTime = () => {
      const now = Date.now();

      if (document.visibilityState !== "visible") {
        return;
      }

      const elapsedSeconds = Math.floor(
        (now - lastSentTime) / 1000
      );

      if (elapsedSeconds > 0) {
        lastSentTime = now;

        sendVisitorActivity({
          page: window.location.pathname,
          timeSpent: elapsedSeconds,
        });
      }
    };

    // Track clicks on interactive elements
    const handleClick = (event) => {
      if (!(event.target instanceof Element)) return;

      const clickedElement = event.target.closest(
        "a, button, [role='button']"
      );

      if (!clickedElement) return;

      sendVisitorActivity({
        page: window.location.pathname,
        clicks: 1,
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        sendTime();
      } else {
        lastSentTime = Date.now();
      }
    };

    const interval = setInterval(() => {
      sendTime();
    }, 15000);

    document.addEventListener("click", handleClick);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      clearInterval(interval);

      document.removeEventListener("click", handleClick);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      sendTime();
    };
  }, []);
}

export default useVisitorTracking;
