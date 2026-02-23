import { toast } from "sonner"

export default function useToaster() {
    const success = (text = "Berhasil") => {
        toast.dismiss()
        return toast.success(text)
    }

    const error = (text = "Gagal") => {
        toast.dismiss()
        return toast.error(text)
    }

    const warning = (text = "Warning") => {
        toast.dismiss()
        return toast.warning(text)
    }

    const info = (text = "Info") => {
        toast.dismiss()
        return toast.info(text)
    }

    const dismiss = () => toast.dismiss()


    return { success, error, warning, info, dismiss }
}
