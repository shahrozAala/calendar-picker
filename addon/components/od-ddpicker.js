import { oneWay, or } from '@ember/object/computed';
import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';
import ODRangePick from '../mixins/od-rangepick';
import layout from '../templates/components/od-ddpicker';
import moment from 'moment';

export default Component.extend(ODRangePick, {
  layout,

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
/* 
  didInsertElement() {
    this._super(...arguments);
    let inputElements = this.element.querySelectorAll('input');
    for(let i=0; i<inputElements.length; i++) {
      inputElements[i].addEventListener('focus', () => {
        this.childViews[0].publicAPI.actions.open();
      });
    }
  },

  willDestroyElement() {
    this._super(...arguments);
    let inputElements = this.element.querySelectorAll('input');
    for(let i=0; i<inputElements.length; i++) {
      inputElements[0].removeEventListener('focus');
    }
  }, */

  focusIn() {
    this.childViews[0].publicAPI.actions.open();
  },

  actions: {

    onOpen(publicApi, e) {
      if(typeof FastBoot === 'undefined' && this.get('mobileDevice')) {
        document.body.classList.add('od-dropdown-no-overflow');
        // iOS fix for blinking cursor on top of modal
        this.set('triggerElement', e.target);
        e.target.disabled = true;
      }

      return true;
    },

    onClose() {
      if(typeof FastBoot === 'undefined' && this.get('mobileDevice')) {
        document.body.classList.remove('od-dropdown-no-overflow');
        // iOS fix for blinking cursor on top of modal
        let triggerElement = this.get('triggerElement');
        if(triggerElement) {
          triggerElement.disabled = false;
        }
      }

      return true;
    }

  },

});
