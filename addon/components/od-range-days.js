import moment from 'moment';
import { computed } from '@ember/object';
import layout from 'calendar-picker/templates/components/od-range-days';
import PowerCalendarRangeDays from 'ember-power-calendar/components/power-calendar-range/days';
import { normalizeRange } from 'calendar-picker/utils/cp-utils';

export default PowerCalendarRangeDays.extend({
  tagName: 'div',
  layout,

  disabledDates: computed('disabledRanges.[]', function() {
    let disabledDates = [];
    let disabledRanges = this.get('disabledRanges');
    let inputFormat = this.get('inputFormat');

    if(disabledRanges){
      // for each disabled range
      disabledRanges.forEach((dr) => {
        disabledDates.push(dr.by('days').map((day) => day.format(inputFormat)));
      });
    }

    return [].concat(...disabledDates);
  }),

  buildDay() {
    let day = this._super(...arguments);

    let inputFormat = this.get('inputFormat');
    let momentDay = moment(day.id, inputFormat).utc().startOf('day');
    let specialRanges = this.get('specialRanges') || [];
    // Match a special range object
    let sro = specialRanges.find((sp) => normalizeRange(sp.range).contains(momentDay));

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
  }

});
