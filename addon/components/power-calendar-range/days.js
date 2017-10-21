import PowerCalendarRangeDays from 'ember-power-calendar/components/power-calendar-range/days';
import layout from '../../templates/components/power-calendar-range/days';

export default PowerCalendarRangeDays.extend({
  layout,

  buildDay(dayMoment) {
    let day = this._super(...arguments);
    let specialDays = this.get('specialDays');
    if(specialDays) {
      specialDays.forEach((sd) => {
        if(sd.id === day.id){
          day.name = sd.name;
          day.class = sd.class;
          day.isDisabled = sd.isDisabled;
        }
      });
    }
    return day;
  }
});
