import PowerCalendarNav from 'ember-power-calendar/components/power-calendar/nav';
import { next } from '@ember/runloop';

export default PowerCalendarNav.extend({

  init() {
    this._super(...arguments);
    next(this, () => {
      this.set('externalCal', this.get('calendar'));
    });
  }

});
