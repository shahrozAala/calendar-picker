import Component from '@ember/component';
import { default as EmberObject, computed } from '@ember/object';
import { next } from '@ember/runloop';
import { isEmpty } from '@ember/utils';
import { isArray } from '@ember/array'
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
  showDaysAround: true,
  sameDayRange: false,
  allowDisabledInRange: false,
  disabledDates: [],
  specialDays: [],

  monthRange: EmberObject.create({
    start: null,
    end: null
  }),

  init() {
    this._super(...arguments);

    next(this, () => {
      this._initMonthRange();
    });
  },

  _initMonthRange() {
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
    let endMonthDate = startMonthDate.clone().add(1, 'month');

    this.set('monthRange.start', startMonthDate);
    this.set('monthRange.end', endMonthDate);
  },

  actions: {

    onSelect(date, calendar) {
      let allowDisabledInRange = this.get('allowDisabledInRange');
      let disabledDates = this.get('disabledDates');
      let specialDays = this.get('specialDays');

      // Check and prevent selecting date ranges when there are disabled days in between
      if(!allowDisabledInRange &&
        ( isArray(disabledDates) && !isEmpty(disabledDates) || isArray(specialDays) && !isEmpty(specialDays)) &&
        (date.moment && date.moment.end)) {
        let disabledSpecialDays = specialDays ? specialDays.filter((sd) =>
          moment(sd.id, 'YYYY-MM-DD').isBetween(date.moment.start, date.moment.end)
        ) : null;

        let disabledDatesBetween = disabledDates ? disabledDates.filter((dd) =>
          moment(dd, 'YYYY-MM-DD').isBetween(date.moment.start, date.moment.end)
        ) : null;

        if((disabledDatesBetween && disabledDatesBetween.length) || (disabledSpecialDays && disabledSpecialDays.length)){
          // ToDO: replace alert with optional/customizable message
          alert('Sorry, selecting dates with unavailable days in between is not allowed');
          this.set('range', null);
          return false;
        }
      }

      this.set('range', date.moment);

      let applyAction = this.get('applyAction');
      if(applyAction) {
        assert('Must pass a "applyAction" action', typeof applyAction === "function");
        applyAction(...arguments);
      }
    },

    changeCenter(amount, type){
      this.set('monthRange.start', this.get('startCalendar.center').clone().add(type, amount));
      this.set('monthRange.end', this.get('endCalendar.center').clone().add(type, amount));
    }
  }
});
