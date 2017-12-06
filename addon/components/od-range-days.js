import moment from 'moment';
import { computed } from '@ember/object';
import layout from 'calendar-picker/templates/components/od-range-days';
import PowerCalendarRangeDays from 'ember-power-calendar/components/power-calendar-range/days';

export default PowerCalendarRangeDays.extend({
  layout,

  disabledDates: computed('disabledRanges.[]', function() {
    let disabledDates = [];
    let disabledRanges = this.get('disabledRanges');
    let inputFormat = this.get('inputFormat');

    if(disabledRanges){
      // for each disabled range
      disabledRanges.forEach((dr) => {
        disabledDates.push(dr.toArray('days').map((day) => day.format(inputFormat)));
      });
    }

    return [].concat(...disabledDates);
  }),

  buildDay() {
    let day = this._super(...arguments);

    let inputFormat = this.get('inputFormat');
    let momentDay = moment(day.id, inputFormat).utc().startOf('day');

    // Match a special range object
    let sro = this.get('specialRanges').find((sp) => this._normalizeRange(sp.range).contains(momentDay));

    if(sro) {
      day.name = sro.name;
      day.isSpecial = true;
      day.isDisabled = sro.isDisabled;
      day.class = `special-day ${sro.class}`;

      if(sro.canSameDayPickStart && momentDay.isSame(sro.range.start, 'day')) {
        day.class = `${day.class} same-day-start`;
        day.canSameDayPickStart = sro.canSameDayPickStart;
        day.isSameDay = true;
        day.isDisabled = false;
      }

      if(sro.canSameDayPickEnd && momentDay.isSame(sro.range.end, 'day')) {
        day.class = `${day.class} same-day-end`;
        day.canSameDayPickEnd = sro.canSameDayPickEnd;
        day.isSameDay = true;
        day.isDisabled = false;
      }
    }

    return day;
  },

  _normalizeRange(range) {
    range.start = range.start.utc().startOf('day');
    range.end = range.end.utc().startOf('day');

    return range;
  }


});
