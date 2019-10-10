import PowerCalendarRange from 'ember-power-calendar/components/power-calendar-range';
import { isBlank } from '@ember/utils';
import { computed } from '@ember/object';
import { htmlSafe } from '@ember/string';

export default PowerCalendarRange.extend({
  tagName: 'div',
  attributeBindings: ['style'],

  style: computed('calendarStyle', function() {
    let style = this.get('calendarStyle');
    if(!isBlank(style) && style) {
      return htmlSafe(style);
    }

    return null;
  }),

  init() {
    this._super(...arguments);
    this.exposeCalendar = this;
    this.calendarStyle = null;
  },

  didInsertElement() {
    this._super(...arguments);

    let onInsertElement = this.get('onInsertElement');
    if(typeof onInsertElement === 'function') {
      onInsertElement(this);
    }
  }

});
