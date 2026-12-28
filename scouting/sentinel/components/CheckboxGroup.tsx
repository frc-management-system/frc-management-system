import { Card, Checkbox } from 'react-native-paper';
import { EventProps } from '../types/CommonTypes';
;

export type CheckboxOption = {
	label: string;
	value: string;
};

type CheckboxGroupProps = {
	options: CheckboxOption[];
	stateValue: string;
	onValueChange?: (events: EventProps[]) => void;
	style?: {};
    field: string;
    eventProps: EventProps[];
    listStyle?: {};
};

export default function CheckboxGroup({
	options,
	stateValue = "",
	onValueChange,
	style,
    field,
    eventProps,
    listStyle
}: CheckboxGroupProps): React.JSX.Element {
    
	const toggleValue = (optionValue: string) => {
        const splitValues = stateValue.split('|').filter((value) => value !== "");
        const nextValues = splitValues.includes(optionValue)
        ? splitValues.filter((checkedValue) => checkedValue !== optionValue)
        : [...splitValues, optionValue];
        console.log(nextValues);
        console.log(nextValues.join('|'));
        const boxChangeEvent: EventProps = {eventType: "UpdateField", field: field, newValue: nextValues.join('|'), logCurrentRobotState: false}
        const totalEvents: EventProps[] = [boxChangeEvent, ...eventProps];
		onValueChange?.(totalEvents);
	};

	return (
		<Card mode='contained' style={style}>
            <Card.Title title="Select Options" />
            <Card.Actions style={listStyle}>
                {options.map((option) => (
                    <Checkbox.Item
                        key={option.value}
                        label={option.label}
                        status={stateValue.split('|').includes(option.value) ? 'checked' : 'unchecked'}
                        onPress={() => toggleValue(option.value)}
                    />
                ))}
            </Card.Actions>
		</Card>
	);
}
