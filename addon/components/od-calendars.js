import { oneWay } from '@ember/object/computed';
import EmberObject from '@ember/object';
import Component from '@ember/component';
import ODRangePick from '../mixins/od-rangepick';
import layout from '../templates/components/od-calendars';
import moment from 'moment';

export default Component.extend(ODRangePick, {
  tagName: 'div',
  layout,
  format: 'MMMM YYYY',

  classNames: ['od-calendars'],
  attributeBindings: [
    'data-odcals-guid'
  ],

  guid: null,

  'data-odcals-guid': oneWay('guid'),

  actions: {
    addMoreMonths(monthsToAdd) {
      let calendars = this.get('calendars');

      // find the last month to add to
      const lastCurrentMonth = calendars.lastObject.center.clone();

      // start of addition needs to be month after last current
      const additionStartDate = lastCurrentMonth.add(1, 'month').startOf('month');
      const additionEndDate = additionStartDate.clone().add(monthsToAdd - 1, 'month');

      // build the range of the addition
      const additionRange = moment().range(additionStartDate, additionEndDate);

      // iterate over range and add months to existing calendar Ember array
      for (let month of additionRange.by('months')) {
        calendars.pushObject(EmberObject.create({
          center: month,
          ref: null
        }));
      }
    }
  }

});
