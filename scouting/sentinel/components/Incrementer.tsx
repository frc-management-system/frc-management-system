import { StyleSheet } from 'react-native';
import { IconButton, Surface, TextInput } from 'react-native-paper';
import { EventProps } from '../types/CommonTypes';

type IncrementerProps = {
	initialValue?: number;
	style?: {};
    handleEvent: (event: EventProps[]) => void;
    eventProps: EventProps[]
    label?: string;
    field: string;
};

export default function Incrementer({ initialValue, style, handleEvent, label, eventProps, field }: IncrementerProps): React.JSX.Element {

	const incrementEvent: EventProps = {eventType: "IncrementField", field: field, logCurrentRobotState: false}
	const decrementEvent: EventProps = {eventType: "DecrementField", field: field, logCurrentRobotState: false}

    const handlePress = (direction: string) => {

		if (direction == "subtract") {
			const totalEvents: EventProps[] = [decrementEvent, ...eventProps];
			handleEvent(totalEvents);
		}
		else
		{
			const totalEvents: EventProps[] = [incrementEvent, ...eventProps];
			handleEvent(totalEvents);
		}
    };


	return (
		<Surface style={{...style, ...styles.container}}>
			<IconButton
				accessibilityLabel="Decrease count"
				icon="minus"
				mode="contained"
				onPress={() =>handlePress("subtract")}
			/>
			<TextInput style={styles.count} label={label} mode="outlined" editable={false} value={String(initialValue)}>
			</TextInput>
			<IconButton
				accessibilityLabel="Increase count"
				icon="plus"
				mode="contained"
				onPress={() => handlePress("add")}
			/>
		</Surface>
	);
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
		flexDirection: 'row',
	},
	count: {
		minWidth: 48,
		textAlign: 'center',
	},
});
