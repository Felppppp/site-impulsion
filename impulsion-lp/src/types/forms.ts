export type FormSubmitStatus = "idle" | "submitting" | "success" | "error";

export interface GenericLeadForm {
    name: string;
    email: string;
    phone: string;
}

export interface FormFieldProps {
    label: string;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
}
