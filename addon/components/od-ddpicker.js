import { oneWay, or } from '@ember/object/computed';
import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';
import ODRangePick from '../mixins/od-rangepick';
import layout from '../templates/components/od-ddpicker';
import moment from 'moment';
import { assert } from '@ember/debug';

export default Component.extend(ODRangePick, {
  tagName: 'div',
  layout,
  format: 'MMMM YYYY',

  media: service(),

  classNames: ['od-ddpicker'],
  attributeBindings: [
    'data-odcp-guid'
  ],

  matchTriggerWidth: false,
  startPlaceholder: null,
  endPlaceholder: null,
  isDropdown: true,

  selectDatesText: "Pick dates",
  selectStartText: "Pick start",
  selectEndText: "Pick end",

  'data-odcp-guid': oneWay('guid'),
  mobileDevice: or('media.isMobile', 'media.isTablet'),
  triggerElement: null,

  selectedDates: computed('start', 'end', function() {
    let fromDate = this.get('start');
    let toDate = this.get('end');

    let { selectDatesText, selectStartText, selectEndText } = this.getProperties(
      ['selectDatesText', 'selectStartText', 'selectEndText']
    );

    fromDate = fromDate && moment(fromDate).isValid() ? moment(fromDate).format('MMM D, YYYY') : null;
    toDate = toDate && moment(toDate).isValid() ? moment(toDate).format('MMM D, YYYY') : null;

    return !fromDate && !toDate ? selectDatesText : `${fromDate || selectStartText}  →  ${toDate || selectEndText}`;
  }),

  actions: {

    onOpen(publicApi, e) {
      if(typeof FastBoot === 'undefined' && this.get('mobileDevice') && e) {
        // iOS fix for blinking cursor on top of modal
        document.body.classList.add('od-dropdown-no-overflow');
        assert('Expects an event or element for mobile open to work', e);
        let element = e.target ? e.target : e;
        this.set('triggerElement', element);
        element.disabled = true;
      }

      if (this.get('willOpen')) {
        this.get('willOpen')();
      }

      return true;
    },

    onClose() {
      if(typeof FastBoot === 'undefined' && this.get('mobileDevice') && this.get('triggerElement')) {
        document.body.classList.remove('od-dropdown-no-overflow');
        // iOS fix for blinking cursor on top of modal
        let triggerElement = this.get('triggerElement');
        if(triggerElement) {
          triggerElement.disabled = false;
        }
      }

      if (this.get('didClose')) {
        this.get('didClose')();
      }

      return true;
    }

  }

});
