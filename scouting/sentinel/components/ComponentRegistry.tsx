import React from 'react';
import { Button, Card, RadioButton, Surface, Text } from 'react-native-paper';
import { MatchScout } from '../contexts/MatchScoutContext';
import { EventProps } from '../types/CommonTypes';
import { ItemSchema } from '../types/ComponentTypes';
import CheckboxGroup from './CheckboxGroup';
import DropDown from './DropDown';
import DynamicTextInput from './DynamicTextInput';
import HeatMap from './HeatMap';
import Incrementer from './Incrementer';


export const button = ({style, onPress, context, children}: {style?: {}, onPress: EventProps[], context:MatchScout, children: string}) => (
    <Button 
        mode="contained"
        style={style}
        onPress={() => context.handleEvent(onPress)}
    >
        {children}
    </Button>
);

export const text = ({style, field, children, context, isMatchInfo, matchDetails}: {style?: {}, field: string, children: string, context: MatchScout, isMatchInfo?: string, matchDetails: {}}) => (
    //<Text style={style}>{isMatchInfo == "true"  ? context.matchInfo[field as keyof typeof context.robotState] : children}</Text>
    //<Text style={style}>{children}</Text>
    <Text style={style}>{field == "" ? (children) : isMatchInfo == 'true' ? (matchDetails[field as keyof typeof matchDetails]) : (context.robotState[field as keyof typeof context.robotState]) }</Text>
);

export const card = ({style, children}: {style?: {}, children: React.ReactNode}) => (
    <Card mode='contained' style={style}>
        {children}
    </Card>
);

export const textInput = ({
    style, 
    label, 
    field,  
    context, 
    isMatchInfo, 
    matchDetails, 
    value,
    editable,
    onChange,
    multiline
    }: {
        style?: {},
        label?: string, 
        field: string, 
        context: MatchScout, 
        isMatchInfo?: string, 
        matchDetails: {},   
        value?: string,
        editable?: string,
        onChange?: EventProps[],
        multiline: string
    }) => (
        <DynamicTextInput 
            style={style}
            label={label}
            value={value == null ? isMatchInfo == 'true' ? (String(matchDetails[field as keyof typeof matchDetails])): (String(context.robotState[field as keyof typeof context.robotState])) : value}
            editable={editable == 'true'}
            onChangeText={context.handleEvent}
            eventProps={onChange ? onChange : []}
            multiline={multiline == 'true'}
            field={field}
        />
);

export const radioButton = ({style, field, onPress, context }: {style?: {}, field: string, onPress?: EventProps[], context: MatchScout}) => (
    <RadioButton.Item
        style={style}
        label={field}
        value={field}  
        onPress={() => context.handleEvent(onPress ?? [])} 
        status={context.robotState[field as keyof typeof context.robotState]} 
    />
);

export const surface = ({style, children}: {style?: {}, children:React.ReactNode}) => (
    <Surface style={style}>
        {children}
    </Surface>
);

export const cardActions = ({style, children}: { style?:{}, children:React.ReactNode}) => (
    <Card.Actions  style={style}>
        {children}
    </Card.Actions>
);

export const dropdown = ({style, defaultSelection, context, items, description}: {style?: {}, defaultSelection: string, context: MatchScout, items: ItemSchema[], description?: string}) => (
    <DropDown
        defaultSelection={defaultSelection}
        options= {items.map((item) => ({
            optionTitle: item.title,
            onPress: () => context.handleEvent(item.onPress)
        }))}
        style={{...style}}
        description={description}
    />
);

export const incrementer = ({style, context, onPress, label, field}: {style?: {}, context: MatchScout, onPress: EventProps[], label?: string, field: string}) => (
    <Incrementer
        style={{...style}}
        initialValue={context.robotState[field as keyof typeof context.robotState]}
        handleEvent={context.handleEvent}
        label={label}
        eventProps={onPress}
        field= {field}
    />
);

export const heatmap = ({style, imageSource, onPress, context, xField, yField}: {style?: {}, imageSource: string, onPress: EventProps[], context: MatchScout, xField: string, yField: string}) => (
    <HeatMap
        style={{...style}}
        image={imageSource}
        onCoordinateChange={context.handleEvent}
        pressCoordinates={{x: context.robotState[xField as keyof typeof context.robotState], y: context.robotState[yField as keyof typeof context.robotState]}}
        onPress={onPress}
    />
);

export const checkboxGroup = ({
    style, 
    options, 
    stateValue, 
    field, 
    onPress,
    context,
    listStyle
    }: {
        style?: {}, 
        options: {label: string, value: string}[], 
        stateValue: string[], 
        field: string, 
        onPress: EventProps[],
        context: MatchScout,
        listStyle?: {}
    }) => (
    <CheckboxGroup
        style={{...style}}
        options={options}
        stateValue={context.robotState[field as keyof typeof context.robotState]}
        onValueChange={context.handleEvent}
        field={field}
        eventProps={onPress}
        listStyle={listStyle}
    />
);

export const radioButtonGroup = ({
    style,
    field,
    onPress,
    context,
    items,
    title
    }: {
        style?: {},
        field: string,
        onPress: EventProps[],
        context: MatchScout,
        items: {title: string, value: string}[],
        title?: string
    }) => (
        <Surface style={{...style}}>
            <Text>{title}</Text>
            <RadioButton.Group 
                onValueChange={(newValue) => context.handleEvent([{eventType: "UpdateField", field: field, newValue: newValue, logCurrentRobotState: false}, ...onPress])} 
                value={context.robotState[field as keyof typeof context.robotState]}>
                {items.map((item) => (
                    <Surface>
                        <Text>{item.title}</Text>
                        <RadioButton
                            key={item.value}
                            value={item.value}
                        />
                    </Surface>
                ))}
            </RadioButton.Group>
        </Surface>
    );

export const ComponentMap: Record<string, React.ComponentType<any>> = {
  button,
  text,
  card,
  radioButton,
  surface,
  cardActions,
  textInput,
  dropdown, 
  incrementer,
  heatmap,
  checkboxGroup,
  radioButtonGroup
};
