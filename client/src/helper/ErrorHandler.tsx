import { toast } from "@/components/ui/toast";
import axios from "axios";

export const ErrorHandler = (error: any) => {
  if (axios.isAxiosError(error)) {
    const err = error.response;
    if (!err) {
      toast.add({
        type: "error",
        title: "Network Error",
        description: error.message || "Cannot connect to server. Please check your server or network.",
      });
      return;
    }

    if (Array.isArray(err.data?.errors)) {
      for (let val of err.data.errors) {
        toast.add({ type: "error", title: "Error", description: String(val) });
      }
    } else if (typeof err.data?.errors === "object" && err.data?.errors !== null) {
      for (let key in err.data.errors) {
        const item = err.data.errors[key];
        const msg = Array.isArray(item) ? item[0] : String(item);
        toast.add({ type: "error", title: "Error", description: msg });
      }
    } else if (err.data?.message) {
      toast.add({ type: "error", title: "Error", description: err.data.message });
    } else if (typeof err.data === "string") {
      toast.add({ type: "error", title: "Error", description: err.data });
    } else if (err.status === 401) {
      toast.add({ type: "error", title: "Error", description: "Unauthorized" });
    } else {
      toast.add({ type: "error", title: "Error", description: error.message || "An error occurred" });
    }
  } else if (error instanceof Error) {
    toast.add({ type: "error", title: "Error", description: error.message });
  }
};
