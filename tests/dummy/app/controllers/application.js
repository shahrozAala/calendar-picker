import moment from 'moment';
import { computed } from '@ember/object';
import Controller from '@ember/controller';

export default Controller.extend({

  from: moment().add(7, 'day'),
  to: moment().add(10, 'day'),

  minDate: moment(),
  maxDate: moment().add(1, 'year'),

  disabledRanges: computed(function() {
    let fromDate = moment().add(5, 'days');
    let toDate = fromDate.clone().add(3, 'days');
    let disabledRange = moment().range(fromDate, toDate);

    return [disabledRange];
  }),

  specialRanges: computed(function() {
    let specialDays = [];

    let fromDate = moment().add(20, 'days');
    let toDate = fromDate.clone().add(4, 'days');
    let rentedRange = moment().range(fromDate, toDate);

    specialDays.push({
      id: fromDate.format('YYYY-MM-DD'),
      range: rentedRange,
      name: 'Booking',
      class: 'booked-day',
      isDisabled: true,
      canSameDayPickStart: true,
      canSameDayPickEnd: true
    });

    return specialDays;
  }),

  actions: {

    setDate(from, to) {
      this.set('from', from ? moment(from) : null);
      this.set('to', to ? moment(to) : null);
    }

  }

});
