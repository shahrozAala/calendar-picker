import PowerCalendarRange from 'ember-power-calendar/components/power-calendar-range';

export default PowerCalendarRange.extend({

  init() {
    this._super(...arguments);
    this.exposeCalendar = this;
  }

});
