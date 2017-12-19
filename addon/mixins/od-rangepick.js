import $ from 'jquery';
import Mixin from '@ember/object/mixin';
import { guidFor } from '@ember/object/internals';
import EmberObject, { computed } from '@ember/object';
import { run, next } from '@ember/runloop';
import { isEmpty } from '@ember/utils';
import { A, isArray } from '@ember/array';
import { assert } from '@ember/debug';
import moment from 'moment';
import { normalizeSRPSameDay } from 'calendar-picker/utils/cp-utils';

export default Mixin.create({

  guid: null,
  start: null,
  end: null,
  rangeApplied: false,
  disabledRanges: [],
  specialRanges: [],
  animateOnApply: false,
  useMomentInput: false,
  useMomentOutput: false,
  inputFormat: 'YYYY-MM-DD',
  outputFormat: 'YYYY-MM-DD',
  displayFormat: 'MMM D, YYYY',
  animOptions: {
    bgHex: '#428627',
    colorHex: '#4a4a4a',
    duration: 150
  },
  closeAfterApply: false,
  closeAfterRange: true,
  animateAfterApply: true,
  minDate: null,
  maxDate: moment().add(1, 'year'),
  applyAction: null,
  applyAfterRange: true,
  disableNavBack: false,
  disableNavForth: false,
  showDaysAround: true,
  allowDisabledInRange: false,
  areMinRangeNights: false,
  numberOfMonths: 2,
  monthRange: null,
  daysComponent: 'od-range-days',
  calendarStyle: null,
  readonly: false,

  init() {
    this._super(...arguments);
    
    if(typeof FastBoot !== 'undefined') {
      return;
    }
  
    this.calendars = [];
    this.monthRange = moment.range(null,null);

    this.set('guid', guidFor(this));

    this._setCalendars();
    this._registerCalendar();
  },

  didReceiveAttrs(attrs) {
    this._super(...arguments);

    if(typeof FastBoot !== 'undefined') {
      return;
    }

    let _attrs = attrs || this.attrs;
    if (!_attrs) { return; }

    if(this.get('range') === null && (_attrs.start || _attrs.end)) {
      this._initSelection();
      this._checkNavegability();
    }
  },

  willDestroy() {
    this._super(...arguments);
    
    if(typeof FastBoot !== 'undefined') {
      return;
    }

    this._unregisterCalendar();
  },

  willRender() {
    this._super(...arguments);

    if(typeof FastBoot !== 'undefined') {
      run(this, 'destroy');
    }
  },

  range: computed('star', 'end', {
    get() {
      return {
        start: this.get('start'),
        end: this.get('end')
      };
    },
    set(key, value) {
      return value;
    }
  }),

  actions: {

    onClose() {
      return true;
    },

    updateCenter(newCenter, calendar) {
      calendar.set('center', newCenter.moment);
      return false;
    },

    onSelect(date) {
      if(this.get('readonly')) { return; }
      let startDate = date.moment && date.moment.start ? date.moment.start : null;
      let endDate = date.moment && date.moment.end ? date.moment.end : null;
      let allowDisabledInRange = this.get('allowDisabledInRange');
      let disabledRanges = this.get('disabledRanges');
      let specialRanges = this.get('specialRanges');
      let applyAction = this.get('applyAction');

      if(startDate && endDate){
        let minRange = this.get('minRange');
        let minRangeAndNights = moment.range(date.moment.start, date.moment.end).diff('day') + (this.get('areMinRangeNights') ? 1 : 0);

        if(minRangeAndNights <= minRange) {
          // ToDO: replace alert with optional/customizable message
          alert(`Sorry, the minimum amount of days to select is ${minRange}`);
          this.set('range', null);
          return false;
        }
      }

      // Check and prevent selecting date ranges when there are disabled days in between
      if(!allowDisabledInRange && ((isArray(disabledRanges) && !isEmpty(disabledRanges)) || (isArray(specialRanges) && !isEmpty(specialRanges)) && endDate)) {
        let selectedRange = moment.range(date.moment.start, date.moment.end);

        let disabledSpecialRanges = specialRanges ? specialRanges.filter((sro) =>
          normalizeSRPSameDay(sro).intersect(selectedRange)
        ) : null;

        let disabledRangesBetween = disabledRanges ? disabledRanges.filter((disabledRange) =>
          disabledRange.intersect(selectedRange)
        ) : null;

        if((disabledRangesBetween && disabledRangesBetween.length) || (disabledSpecialRanges && disabledSpecialRanges.length)){
          // ToDO: replace alert with optional/customizable message
          alert('Sorry, selecting dates with unavailable days in between is not allowed');
          this.set('range', null);
          return false;
        }
      }

      this.set('range', date.moment);

      this.set('isSelecting', false);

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

        if(this.get('closeAfterApply') && this.get('isDropdown')) {
          if(this.get('closeAfterRange') && isEmpty(endDate)) {
            return;
          }
          //ToDo: Improve by getting a real referece to the publicAPI
          if(this.get('animateOnApply') && $.Velocity && $.Velocity.mock !== true){
            let animOptions = this.get('animOptions');
            assert('You need to pass a valid animOptions object',
              animOptions && animOptions.bgHex && animOptions.colorHex && animOptions.duration
            );
            next(this, () => {
              $('.od-ddpicker-content .ember-power-calendar-day--selected')
                .not('.ember-power-calendar-day--range-start')
                .not('.ember-power-calendar-day--range-end').velocity({
                backgroundColor: animOptions.bgHex, color: animOptions.colorHex
              }, animOptions.duration, { mobileHA: false }, () => {
                this.get('childViews')[0].get('publicAPI.actions').close();
              });
            });
          } else {
            next(this, () => {
              this.get('childViews')[0].get('publicAPI.actions').close();
            });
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
      let calendars = this.get('calendars');
      let startRangeCenter = calendars.get('firstObject.center');

      if(startRangeCenter && startRangeCenter.isValid()) {
        calendars.forEach((calendar) => {
          calendar.set('center', calendar.get('center').clone().add(amount, type));
        });

        this.set('monthRange', moment.range(calendars.get('firstObject.center'), calendars.get('lastObject.center')));
        this._checkNavegability();
      }
    }
  },

  _setCalendars(startDate) {
    let calendars = A();
    let numberOfMonths = this.get('numberOfMonths');

    let start = startDate || moment(this.get('start'));
    let minDate = moment(this.get('minDate'));
    let startMonth = null;

    if(start && start.isValid()){
      startMonth = start;
    } else if(minDate && minDate.isValid()){
      startMonth = minDate;
    } else {
      startMonth = moment();
    }

    if(!startMonth) {
      return;
    }

    let startMonthDate = startMonth.startOf('month');
    let endMonthDate = startMonth.clone().add(numberOfMonths -1, 'month');

    let monthRange = moment().range(startMonthDate, endMonthDate);

    this.set('monthRange', monthRange);

    for (let month of monthRange.by('months')) {
      calendars.pushObject(EmberObject.create({
        center: month,
        ref: null
      }));
    }

    this.set('calendars', calendars);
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

  _initSelection() {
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
