import Component from '@ember/component';
import layout from 'calendar-picker/templates/components/od-ddpicker/day-button';

export default Component.extend({
  layout,

  tagName: 'button',
  classNames: ['ember-power-calendar-day'],
  classNameBindings: [
    'onSelect:ember-power-calendar-day--interactive',
    'day.isCurrentMonth:ember-power-calendar-day--current-month:ember-power-calendar-day--other-month',
    'day.isSelected:ember-power-calendar-day--selected',
    'day.isToday:ember-power-calendar-day--today',
    'day.isFocused:ember-power-calendar-day--focused',
    'day.isRangeStart:ember-power-calendar-day--range-start',
    'day.isRangeEnd:ember-power-calendar-day--range-end',
    'day.class'
  ],
  attributeBindings: ['day.isDisabled:disabled', 'day.id:data-date', 'day.name:label']

});
