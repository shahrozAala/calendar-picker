import Controller from '@ember/controller';
import moment from 'moment';

export default Controller.extend({

  from: null,
  to: null,

  minDate: new Date(),

  init() {
    this._super(...arguments);

    this.from = moment();
    this.to = null;
  },

  actions: {
    setDate(date) {
      this.set('from', date.moment.start);
      this.set('to', date.moment.end);
    }
  }
});
