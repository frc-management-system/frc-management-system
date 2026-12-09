import { TextInput } from "react-native-paper";
import { EventProps } from "../types/CommonTypes";

type TextInputProps = {
        style?: {},
        label?: string,
        value: string
        onChangeText: (events: EventProps[]) => void,
        eventProps: EventProps[],
        field: string
        multiline: boolean,
        editable: boolean
    };

export default function DynamicTextInput({style, label, value, onChangeText, eventProps, field, multiline, editable}: TextInputProps): React.JSX.Element {

    const handleChange = (): void => {
        const updatedProps: EventProps[] = eventProps.map((event: EventProps) => (
            event.field == field ? ({...event, newValue: value}) : event
        ));
         onChangeText(updatedProps);
    };
    

    return (
        <TextInput
            mode="outlined"
            style={{...style}}
            label={label}
            value={value}
            onChange={handleChange}
            multiline= {multiline}
            editable={editable}
        >

        </TextInput>
    );
}