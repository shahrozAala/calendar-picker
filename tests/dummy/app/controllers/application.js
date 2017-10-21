import Controller from '@ember/controller';
import { computed} from '@ember/object';
import moment from 'moment';

export default Controller.extend({

  from: null,
  to: null,

  minDate: new Date(),

  specialDays: computed(function() {
    let fromDate = moment().add(15, 'days');
    let toDate = fromDate.clone().add(7, 'days');
    let rentedRange = moment().range(fromDate, toDate);
    let otherRange = moment().range(fromDate.clone().add(15,'days'), toDate.clone().add(25,'days'));

    let rented = rentedRange.toArray('days').map((day) => {
      return {
        id: day.format('YYYY-MM-DD'),
        name: 'Rental',
        class: 'rented-day',
        isDisabled: true
      }
    });

    let other = otherRange.toArray('days').map((day) => {
      return {
        id: day.format('YYYY-MM-DD'),
        name: 'Other',
        class: 'other-day',
        isDisabled: true
      }
    });

    return rented.concat(other);
  }),

  actions: {
    setDate(date) {
      this.set('from', date.moment.start);
      this.set('to', date.moment.end);
    }
  }
});
