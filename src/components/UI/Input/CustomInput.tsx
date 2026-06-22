import { Controller, type Control, type FieldError } from "react-hook-form";
import type { FormValues } from "../../../models";

interface Props {
    title: keyof FormValues;
    control: Control<FormValues>;
    label: string;
    type?: string;
    error?: FieldError;
}

const InputForm = ({title, control, label, type, error}: Props) => {

    return(
        <div className="form-group">
            <label htmlFor={title}>{label}</label>
            <Controller 
                name={title}
                control={control}
                render={ ({field}) => {
                    if(type === "checkbox"){
                        return(
                            <div className="checkbox-wrapper">
                                <input
                                    id={title}
                                    type="checkbox"
                                    checked={Boolean(field.value)}
                                    onChange={(e) => field.onChange(e.target.checked)}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                    className={`form-control ${error ? "is-invalid": ""}`}
                                />
                                <span className="checkbox-label">{Boolean(field.value) ? "Yes" : "No"}</span>
                            </div>
                        )
                    }else{
                        return(
                            <input
                                id={title}
                                type={type}
                                value={String(field.value ?? "")}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                name={field.name}
                                ref={field.ref}
                                placeholder={`Enter ${title}...`}
                                className={`form-control ${error ? "is-invalid" : ""}`}
                            />        
                        )
                    }
                }}
            />
            {error && <p className="error">{error.message}</p>}
        </div>
    )
}

export default InputForm;
