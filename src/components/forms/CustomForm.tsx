import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { schema, type FormValues } from "../../models";
import InputForm from "../UI/Input/CustomInput";

interface Props {
    onCreate: (data: FormValues) => Promise<void>;
    loading: boolean;
}

const CustomForm = ({onCreate,loading}: Props) => {
    
    const {control, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
        resolver: zodResolver(schema),
        mode: "onBlur",
        defaultValues: {
            title: "",
            completed: false
        },
    });

    const onSubmitData: SubmitHandler<FormValues> = async (formData) => {
        await onCreate(formData);
        reset()
    }
    return(
        <form onSubmit={handleSubmit(onSubmitData)}>
            <InputForm title="title" control={control} label="Title" type="text" error={errors.title}/>
            <InputForm title="completed" control={control} label="Completed" type="checkbox" error={errors.completed}/>
            <button className="btn-submit" type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Task"}
            </button>
        </form>
    )
}

export default CustomForm;
