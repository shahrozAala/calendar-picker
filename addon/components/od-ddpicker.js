import $ from 'jquery';
import Component from '@ember/component';
import { computed } from '@ember/object';
import { next } from '@ember/runloop';
import { isEmpty } from '@ember/utils';
import { isArray } from '@ember/array';
import { assert } from '@ember/debug';
import { guidFor } from '@ember/object/internals';
import layout from 'calendar-picker/templates/components/od-ddpicker';
import moment from 'moment';

export default Component.extend({
  layout,

  classNames: ['od-ddpicker'],
  attributeBindings: [
    'data-odcp-guid'
  ],

  guid: null,
  range: null,
  start: null,
  startPlaceholder: null,
  end: null,
  endPlaceholder: null,
  minDate: null,
  applyAction: null,
  applyAfterRange: false,
  disableNavBack: false,
  disableNavForth: false,
  rangeApplied: false,
  startCalendar: null,
  endCalendar: null,
  showDaysAround: true,
  sameDayRange: false,
  allowDisabledInRange: false,
  matchTriggerWidth: false,
  closeAfterApply: true,
  animateAfterApply: true,
  disabledDates: [],
  specialDays: [],
  animateOnApply: false,
  useMomentInput: false,
  useMomentOutput: false,
  inputFormat: 'YYYY-MM-DD',
  outputFormat: 'YYYY-MM-DD',
  displayFormat: 'MMM D, YYYY',
  animOptions: {
    bgHex: '#44852B',
    colorHex: '#FFF',
    duration: 150
  },

  monthRange: moment.range(null,null),

  init() {
    this._super(...arguments);

    next(this, () => {
      this.set('guid', guidFor(this));
      this._setMonthRange();
      this._checkNavegability();
      this._registerCalendar();
    });
  },

  didReceiveAttrs(attrs) {
    if (!attrs) { return; }
    this._super(...arguments);

    if(this.get('range') === null && (attrs.start || attrs.end)) {
      this._setStartEnd();
      this._setMonthRange();
      this._checkNavegability();
    }
  },

  'data-odcp-guid': computed.oneWay('guid'),
  selectedDates: computed('start', 'end', function() {
    let fromDate = moment(this.get('start'));
    let toDate = moment(this.get('end'));

    return fromDate.isValid() && toDate.isValid() ? `${fromDate.format('MMM D, YYYY')} → ${toDate.format('MMM D, YYYY')}` : 'Trip Dates';
  }),

  willDestroy() {
    this._super(...arguments);
    this._unregisterCalendar();
  },

  actions: {

    onClose() {
      return true;
    },

    onSelect(date) {
      let startDate = date.moment && date.moment.start ? date.moment.start : null;
      let endDate = date.moment && date.moment.end ? date.moment.end : null;
      let allowDisabledInRange = this.get('allowDisabledInRange');
      let disabledDates = this.get('disabledDates');
      let specialDays = this.get('specialDays');
      let applyAction = this.get('applyAction');

      // Check and prevent selecting date ranges when there are disabled days in between
      if(!allowDisabledInRange && ((isArray(disabledDates) && !isEmpty(disabledDates)) || (isArray(specialDays) && !isEmpty(specialDays)) && endDate)) {
        let inputFormat = this.get('inputFormat');

        let disabledSpecialDays = specialDays ? specialDays.filter((sd) =>
          moment(sd.id, inputFormat).isBetween(startDate, endDate)
        ) : null;

        let disabledDatesBetween = disabledDates ? disabledDates.filter((dd) =>
          moment(dd, inputFormat).isBetween(startDate, endDate)
        ) : null;

        if((disabledDatesBetween && disabledDatesBetween.length) || (disabledSpecialDays && disabledSpecialDays.length)){
          // ToDO: replace alert with optional/customizable message
          alert('Sorry, selecting dates with unavailable days in between is not allowed');
          this.set('range', null);
          return false;
        }
      }

      this.set('range', date.moment);

      if(applyAction) {
        let applyAfterRange = this.get('applyAfterRange');

        if(applyAfterRange && isEmpty(endDate)) {
          return false;
        }

        assert('Must pass a "applyAction" action', typeof applyAction === 'function');

        if(!this.get('useMomentOutput')){
          let outputFormat = this.get('outputFormat');
          startDate = startDate.format(outputFormat);
          endDate = endDate === null && !applyAfterRange ? null : endDate.format(outputFormat);
        }

        applyAction(startDate, endDate);

        if(this.get('closeAfterApply')) {
          //ToDo: Improve by getting a real referece to the publicAPI
          if(this.get('animateOnApply') && $.Velocity.mock !== true){
            let animOptions = this.get('animOptions');
            assert('You need to pass a valid animOptions object',
              animOptions && animOptions.bgHex && animOptions.colorHex && animOptions.duration
            );
            next(this, () => {
              $('.ember-power-calendar-day--selected')
                .not('.ember-power-calendar-day--range-start')
                .not('.ember-power-calendar-day--range-end').velocity({
                backgroundColor: animOptions.bgHex, color: animOptions.colorHex
              }, animOptions.duration, { mobileHA: false }, () => {
                this.get('childViews')[0].get('publicAPI.actions').close();
              });
            });
          } else {
            this.get('childViews')[0].get('publicAPI.actions').close();
          }
        }
      }
    },

    reset() {
      let clearRange = { start: null, end: null };
      this.set('range', clearRange);
      this.setProperties(clearRange);

      return false;
    },

    changeCenter(amount, type){
      let startRangeCenter = this.get('startCalendar.center');

      if(startRangeCenter && startRangeCenter.isValid()) {
        let rangeStart = startRangeCenter.clone().add(type, amount);
        // TODO: Remove hardcoded double date alteration hack for single calendar:
        let rangeEnd = this.get('doubleCalendar') ?
          this.get('endCalendar.center').clone().add(type, amount) :
          this.get('startCalendar.center').clone().add(type, amount).add(type, amount);

        this.set('monthRange', moment.range(rangeStart, rangeEnd));
        this._checkNavegability();
      }
    }
  },

  _checkNavegability() {
    let minDate = this.get('minDate');
    let maxDate = this.get('maxDate');
    let monthRange = this.get('monthRange').clone();

    if(monthRange) {
      if(minDate) {
        this.set('disableNavBack', monthRange.start.isBefore(minDate));
      }
      if(maxDate) {
        this.set('disableNavForth', monthRange.end.endOf('month').isAfter(maxDate));
      }
    }
  },

  _setStartEnd() {
    let start = this.get('start');
    let end = this.get('end');
    let inputFormat = this.get('inputFormat');

    if(this.get('useMomentInput')){
      start = start && start.isValid() ? start.format(inputFormat) : null;
      end = end && end.isValid() ? end.format(inputFormat) : null;
    } else {
      start = start ? moment(start, inputFormat) : null;
      end = end ? moment(end, inputFormat) : null;
    }

    if(start && end) {
      this.set('range', moment.range(start,end));
    }

    this.setProperties({ start, end });
  },

  _setMonthRange(rangeStartDate) {
    let start = rangeStartDate ? rangeStartDate : moment(this.get('start'));
    let minDate = moment(this.get('minDate'));
    let startMonth = null;

    if(start.isValid()){
      startMonth = start;
    } else if(minDate.isValid()){
      startMonth = minDate;
    } else {
      startMonth = moment();
    }

    let startMonthDate = startMonth.startOf('month');
    let endMonthDate = startMonthDate.clone().add(1, 'month');

    this.set('monthRange', moment.range(startMonthDate, endMonthDate));
    this._checkNavegability();
  },

  _registerCalendar() {
    if (window) {
      window.__calendarPickers = window.__calendarPickers || {};
      window.__calendarPickers[this.get('guid')] = this;
    }
  },

  _unregisterCalendar() {
    if (window) {
      delete window.__calendarPickers[this.get('guid')];
    }
  }

});
