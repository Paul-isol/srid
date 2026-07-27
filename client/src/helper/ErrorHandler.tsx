import { toast } from "@/components/ui/toast";
import axios from "axios";

export const ErrorHandler = (error: any) => {
  if (axios.isAxiosError(error)) {
    const err = error.response;
    if (Array.isArray(err?.data.errors)) {
      for (let val of err?.data.errors) {
        toast.add({ type: "error", title: "Error", description: val })
      }
    } else if (typeof err?.data.errors === "object") {
      for (let key in err?.data.errors) {
        toast.add({ type: "error", title: "Error", description: err?.data.errors[key][0] })
      }
    } else if (err?.data) {
      toast.add({ type: "error", title: "Error", description: err?.data })
    } else if(err.status == 401) {
      toast.add({ type: "error", title: "Error", description: "Unauthorized" })
    } else if (err) {
      toast.add({ type: "error", title: "Error", description: err?.data })
    }
  }
}
