import { oneWay } from '@ember/object/computed';
import Component from '@ember/component';
import { computed } from '@ember/object';
import ODRangePick from '../mixins/od-rangepick';
import layout from '../templates/components/od-ddpicker';
import moment from 'moment';

export default Component.extend(ODRangePick, {
  layout,

  classNames: ['od-ddpicker'],
  attributeBindings: [
    'data-odcp-guid'
  ],

  startPlaceholder: null,
  endPlaceholder: null,
  matchTriggerWidth: false,
  isDropdown: true,

  'data-odcp-guid': oneWay('guid'),

  selectedDates: computed('start', 'end', function() {
    let fromDate = moment(this.get('start'));
    let toDate = moment(this.get('end'));

    return fromDate.isValid() && toDate.isValid() ? `${fromDate.format('MMM D, YYYY')} → ${toDate.format('MMM D, YYYY')}` : 'Trip Dates';
  })

});
