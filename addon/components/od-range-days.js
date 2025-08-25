import PowerCalendarRangeDays from 'ember-power-calendar/components/power-calendar-range/days';
import { normalizeRange } from 'calendar-picker/utils/cp-utils';
import { tracked } from '@glimmer/tracking';
import { isEmpty } from '@ember/utils';
import moment from 'moment';

export default class OdCalendarRangeComponent extends PowerCalendarRangeDays {
  @tracked disabledRanges = [];
  @tracked inputFormat = 'YYYY-MM-DD';
  @tracked specialRanges = [];

  get disabledDates() {
    if (isEmpty(this.disabledRanges)) {
      return [];
    }

    let inputFormat = this.inputFormat;

    return this.disabledRanges
      .map((dr) => dr.by('days').map((day) => day.format(inputFormat)))
      .flat();
  }

  buildDay(day, ...args) {
    let builtDay = super.buildDay(day, ...args);

    let inputFormat = this.inputFormat;
    let momentDay = moment(builtDay.id, inputFormat).utc().startOf('day');

    let sro = (this.specialRanges || []).find((sp) =>
      normalizeRange(sp.range).contains(momentDay)
    );

    if (sro) {
      builtDay.name = sro.name;
      builtDay.isSpecial = true;
      builtDay.isDisabled = sro.isDisabled;
      builtDay.class = `special-day ${sro.class}`;

      if (sro.canSameDayPickStart && momentDay.isSame(sro.range.start, 'day')) {
        builtDay.class = `${builtDay.class} same-day-start`;
        builtDay.canSameDayPickStart = true;
        builtDay.isSameDay = true;
        builtDay.isDisabled = false;
      }

      if (sro.canSameDayPickEnd && momentDay.isSame(sro.range.end, 'day')) {
        builtDay.class = `${builtDay.class} same-day-end`;
        builtDay.canSameDayPickEnd = true;
        builtDay.isSameDay = true;
        builtDay.isDisabled = false;
      }
    }
    return builtDay;
  }
}
