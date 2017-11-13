import moment from 'moment';
import { computed } from '@ember/object';
import layout from 'calendar-picker/templates/components/power-calendar-range/days';
import PowerCalendarRangeDays from 'ember-power-calendar/components/power-calendar-range/days';

export default PowerCalendarRangeDays.extend({
  layout,

  disabledRanges: computed('disabledDates', function() {
    let ranges = [];
    let disabledDates = this.get('disabledDates');

    if(disabledDates){
      let prevDay = null;
      let startDate = null;

      disabledDates.forEach((dd, i, dates) => {
        let day = moment(dd);
        let isLastDay = (i === dates.length -1);

        if(day.isValid) {
          if(startDate === null) {
            startDate = day;
          }
          if((prevDay && !prevDay.clone().add(1, 'day').isSame(day, 'day')) || isLastDay) {
            ranges.push(moment.range(startDate, isLastDay ? day : prevDay));
            startDate = day;
          }
          prevDay = day;
        }
      });
    }

    return ranges;
  }),

  specialRanges: computed('specialDays', function() {
    let ranges = [];
    let specialDays = this.get('specialDays');

    if(specialDays) {
      let prevDay = null;
      let startDate = null;

      specialDays.forEach(({ id }, i, dates) => {
        let day = moment(id);
        let isLastDay = (i === dates.length -1);

        if(day.isValid) {
          if(startDate === null) {
            startDate = day;
          }
          if((prevDay && !prevDay.clone().add(1, 'day').isSame(day, 'day')) || isLastDay) {
            ranges.push(moment.range(startDate, isLastDay ? day : prevDay));
            startDate = day;
          }
          prevDay = day;
        }
      });
    }

    return ranges;
  }),

  buildDay() {
    let day = this._super(...arguments);
    let specialDays = this.get('specialDays');
    let allowSameDayRange = this.get('sameDayRange');

    if(specialDays) {
      specialDays.forEach((sd) => {
        if(sd.id === day.id){
          day.name = sd.name;
          day.class = `${sd.class} special-day`;
          day.isSpecial = true;
          day.isDisabled = sd.isDisabled;
        }
      });
    }

    if(allowSameDayRange) {
      this.get('specialRanges').concat(this.get('disabledRanges')).forEach(range => {
        let currentDay = moment(day.date);
        if(currentDay.isSame(range.start, 'day')){
          day.class = typeof day.class === 'string' ? day.class + ' same-day-start' : 'same-day-start';
          day.isSameDay = true;
          day.isDisabled = false;
        } else if (currentDay.isSame(range.end, 'day')) {
          day.class = typeof day.class === 'string' ? day.class + ' same-day-end' : 'same-day-end';
          day.isSameDay = true;
          day.isDisabled = false;
        }
      });
    }

    return day;
  }
});
