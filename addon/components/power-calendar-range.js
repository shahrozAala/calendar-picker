import { next } from '@ember/runloop';
import PowerCalendarRange from 'ember-power-calendar/components/power-calendar-range';

export default PowerCalendarRange.extend({

  init() {
    this._super(...arguments);
    next(this, () => {
      this.set('externalCal', this);
    });
  }

});
