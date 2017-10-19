import Component from '@ember/component';
import { default as EmberObject, computed } from '@ember/object';
import { next } from '@ember/runloop';
import { assert } from '@ember/debug';
import layout from './template';
import moment from 'moment';

export default Component.extend({
  layout,

  range: null,
  start: null,
  startPlaceholder: null,
  end: null,
  endPlaceholder: null,
  minDate: null,
  applyAction: null,
  applyAfterRange: false,
  rangeApplied: false,
  startCalendar: null,
  endCalendar: null,

  monthRange: EmberObject.create({
    start: null,
    end: null,
    month: null,
  }),

  init() {
    this._super(...arguments);
    next(this, () => {
      this.send('updateMonthRange');
    });
  },

  actions: {

    updateMonthRange() {
      let start = moment(this.get('start'));
      let minDate = moment(this.get('minDate'));
      let monthRange = this.get('monthRange');
      let startMonth = null;

      if(start.isValid()){
        startMonth = start;
      } else if(minDate.isValid()){
        startMonth = minDate;
      } else {
        startMonth = moment();
      }

      let startMonthDate = startMonth.startOf('month');

      this.set('monthRange.start', startMonthDate);
      this.set('monthRange.start', startMonthDate.add(1, 'month'));
    },

    onSelect(date, calendar) {
      this.set('range', date.moment);

      if(this.get('applyAfterRange') && !(date.moment.start && date.moment.end)) {
        return false;
      }

      let applyAction = this.get('applyAction');
      assert('Must pass a "applyAction" action', typeof applyAction === "function");
      applyAction(...arguments);
    },

    changeCenter(amount, type){
      this.startCalendar.actions.changeCenter(this.startCalendar.center.add(type, amount), this.startCalendar);
      this.endCalendar.actions.changeCenter(this.endCalendar.center.add(type, amount), this.endCalendar);
      this.send('updateMonthRange');
    }
  }
});
