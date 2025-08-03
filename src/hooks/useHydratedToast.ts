import { useState, useEffect } from "react";
import { toast } from "sonner";

export function useHydratedToast(
  message: string,
  type: "error" | "success" | "info" | "warning"
) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && message) {
      switch (type) {
        case "success":
          toast.success(message);
          break;
        case "error":
          toast.error(message);
          break;
        case "info":
          toast.info(message);
          break;
        case "warning":
          toast.warning(message);
          break;
      }
    }
  }, [hydrated, message, type]); // ✅ Added `type`
}
