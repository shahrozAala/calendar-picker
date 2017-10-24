import Controller from '@ember/controller';
import { computed} from '@ember/object';
import moment from 'moment';

export default Controller.extend({

  from: null,
  to: null,

  minDate: new Date(),

/*  disabledDates: computed(function() {
    let fromDate = moment().add(5, 'days');
    let toDate = fromDate.clone().add(3, 'days');
    let disabledRange = moment().range(fromDate, toDate);
    let secondDisabledRange = moment().range(fromDate.clone().add(5, 'days'), toDate.clone().add(5, 'days'));

    disabledRange = disabledRange.toArray('days').map((day) =>
      day.format('YYYY-MM-DD')
    );

    secondDisabledRange = secondDisabledRange.toArray('days').map((day) =>
      day.format('YYYY-MM-DD')
    );

    return disabledRange.concat(secondDisabledRange);
  }),*/

  specialDays: computed(function() {
    let fromDate = moment().add(20, 'days');
    let toDate = fromDate.clone().add(4, 'days');
    let rentedRange = moment().range(fromDate, toDate);

    return rentedRange.toArray('days').map((day) => {
      return {
        id: day.format('YYYY-MM-DD'),
        name: 'Rental',
        class: 'rented-day',
        isDisabled: false
      }
    });
  }),

  actions: {
    setDate(date) {
      this.set('from', date.moment.start);
      this.set('to', date.moment.end);
    }
  }
});
