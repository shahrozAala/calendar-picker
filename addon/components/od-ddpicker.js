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

  selectDatesText: "Pick dates",
  selectStartText: "Pick start",
  selectEndText: "Pick end",

  'data-odcp-guid': oneWay('guid'),

  selectedDates: computed('start', 'end', function() {
    let fromDate = this.get('start');
    let toDate = this.get('end');

    let { selectDatesText, selectStartText, selectEndText } = this.getProperties(
      ['selectDatesText', 'selectStartText', 'selectEndText']
    );

    fromDate = fromDate && moment(fromDate).isValid() ? moment(fromDate).format('MMM D, YYYY') : null;
    toDate = toDate && moment(toDate).isValid() ? moment(toDate).format('MMM D, YYYY') : null;

    return !fromDate && !toDate ? selectDatesText : `${fromDate || selectStartText}  →  ${toDate || selectEndText}`;
  })

});
