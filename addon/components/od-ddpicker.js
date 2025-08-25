import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';
import { guidFor } from '@ember/object/internals';
import { next } from '@ember/runloop';
import { isEmpty } from '@ember/utils';
import { A, isArray } from '@ember/array';
import { assert } from '@ember/debug';
import { normalizeSRPSameDay } from 'calendar-picker/utils/cp-utils';
import moment from 'moment';
import 'moment-range';

export default class OdDdpicker extends Component {
  @service media;

  @tracked guid = null;
  @tracked start = null;
  @tracked end = null;
  @tracked rangeApplied = false;
  @tracked disabledRanges = [];
  @tracked specialRanges = [];
  @tracked useMomentInput = false;
  @tracked useMomentOutput = false;
  @tracked inputFormat = 'YYYY-MM-DD';
  @tracked outputFormat = 'YYYY-MM-DD';
  @tracked displayFormat = 'MMM D, YYYY';
  @tracked closeAfterApply = false;
  @tracked closeAfterRange = true;
  @tracked minDate = null;
  @tracked maxDate = moment().add(1, 'year');
  @tracked applyAction = null;
  @tracked applyAfterRange = true;
  @tracked disableNavBack = false;
  @tracked disableNavForth = false;
  @tracked showDaysAround = true;
  @tracked allowDisabledInRange = false;
  @tracked areMinRangeNights = false;
  @tracked numberOfMonths = 2;
  @tracked monthRange = null;
  @tracked daysComponent = 'od-range-days';
  @tracked calendarStyle = null;
  @tracked readonly = false;
  @tracked updateCenter = true;

  @tracked format = 'MMMM YYYY';
  @tracked triggerElement = null;
  @tracked isSelecting = false;

  @tracked matchTriggerWidth = false;
  @tracked startPlaceholder = null;
  @tracked endPlaceholder = null;
  @tracked isDropdown = true;
  @tracked selectDatesText = 'Pick dates';
  @tracked selectStartText = 'Pick start';
  @tracked selectEndText = 'Pick end';

  @tracked calendars = A();

  constructor() {
    super(...arguments);
    this.guid = guidFor(this);
    this.monthRange = moment.range(null, null);

    this.start = this.args.start || null;
    this.end = this.args.end || null;
    this.disabledRanges = this.args.disabledRanges || [];
    this.specialRanges = this.args.specialRanges || [];
    this.useMomentInput = this.args.useMomentInput || false;
    this.useMomentOutput = this.args.useMomentOutput || false;
    this.inputFormat = this.args.inputFormat || 'YYYY-MM-DD';
    this.outputFormat = this.args.outputFormat || 'YYYY-MM-DD';
    this.displayFormat = this.args.displayFormat || 'MMM D, YYYY';
    this.closeAfterApply = this.args.closeAfterApply || false;
    this.closeAfterRange = this.args.closeAfterRange || true;
    this.minDate = this.args.minDate || null;
    this.maxDate = this.args.maxDate || moment().add(1, 'year');
    this.applyAction = this.args.applyAction || null;
    this.applyAfterRange = this.args.applyAfterRange || true;
    this.disableNavBack = this.args.disableNavBack || false;
    this.disableNavForth = this.args.disableNavForth || false;
    this.showDaysAround = this.args.showDaysAround || true;
    this.allowDisabledInRange = this.args.allowDisabledInRange || false;
    this.areMinRangeNights = this.args.areMinRangeNights || false;
    this.numberOfMonths = this.args.numberOfMonths || 2;
    this.daysComponent = this.args.daysComponent || 'od-range-days';
    this.calendarStyle = this.args.calendarStyle || null;
    this.readonly = this.args.readonly || false;
    this.updateCenter = this.args.updateCenter !== undefined ? this.args.updateCenter : true;
    this.format = this.args.format || 'MMMM YYYY';

    this.matchTriggerWidth = this.args.matchTriggerWidth || false;
    this.startPlaceholder = this.args.startPlaceholder || null;
    this.endPlaceholder = this.args.endPlaceholder || null;
    this.isDropdown = this.args.isDropdown !== undefined ? this.args.isDropdown : true;
    this.selectDatesText = this.args.selectDatesText || 'Pick dates';
    this.selectStartText = this.args.selectStartText || 'Pick start';
    this.selectEndText = this.args.selectEndText || 'Pick end';

    this._setCalendars();
    this._registerCalendar();

    if (this.range.start === null && this.range.end === null && (this.args.start || this.args.end)) {
      this._initSelection();
      this._checkNavegability();
    }
  }

  willDestroy() {
    super.willDestroy(...arguments);
    this._unregisterCalendar();
    if (typeof window !== 'undefined' && this.media.isMobile) {
      document.body.classList.remove('od-dropdown-no-overflow');
    }
  }

  get selectedDates() {
    let fromDate = this.start;
    let toDate = this.end;

    let {
      selectDatesText,
      selectStartText,
      selectEndText
    } = this;

    fromDate = fromDate && moment(fromDate).isValid() ? moment(fromDate).format('MMM D, YYYY') : null;
    toDate = toDate && moment(toDate).isValid() ? moment(toDate).format('MMM D, YYYY') : null;

    return !fromDate && !toDate ?
      selectDatesText :
      `${fromDate || selectStartText}  →  ${toDate || selectEndText}`;
  }

  get mobileDevice() {
    return this.media.isMobile || this.media.isTablet;
  }

  get range() {
    return {
      start: this.start ? this._formatDate(this.start) : null,
      end: this.end ? this._formatDate(this.end) : null
    };
  }

  goToDate(date) {
    const newDate = moment(date);
    const minDate = this.minDate;
    const maxDate = this.maxDate;

    if ((minDate && newDate.isBefore(minDate)) || (maxDate && newDate.isAfter(maxDate))) {
      return false;
    }

    const monthsDiff = newDate.startOf('month').diff(this.monthRange.start.startOf('month'), 'months');
    this.changeCenter(monthsDiff, 'months');
  }
  @action
  updateStartDate(dom, value) {
    this.start = value[0];
  }
  @action
  updateEndDate(dom, value) {
    this.end = value[0];
  }
  @action
  onOpen(publicApi, e) {
    if (typeof FastBoot === 'undefined' && this.mobileDevice && e) {
      document.body.classList.add('od-dropdown-no-overflow');
      assert('Expects an event or element for mobile open to work', e);
      let element = e.target ? e.target : e;
      this.triggerElement = element;
      element.disabled = true;
    }

    if (this.args.willOpen) {
      this.args.willOpen();
    }

    return true;
  }

  @action
  onClose() {
    if (typeof FastBoot === 'undefined' && this.mobileDevice && this.triggerElement) {
      document.body.classList.remove('od-dropdown-no-overflow');
      let triggerElement = this.triggerElement;
      if (triggerElement) {
        triggerElement.disabled = false;
      }
    }

    if (this.args.didClose) {
      this.args.didClose();
    }

    return true;
  }

  updateCenter(newCenter, calendar) {
    calendar.center = newCenter.moment;
    return false;
  }

  @action
  onSelect(dropdown, date) {
    if (this.readonly) { return; }
    let startDate = date.moment && date.moment.start ? date.moment.start : null;
    let endDate = date.moment && date.moment.end ? date.moment.end : null;
    let allowDisabledInRange = this.allowDisabledInRange;
    let disabledRanges = this.disabledRanges;
    let specialRanges = this.specialRanges;
    let applyAction = this.applyAction;
    let minRange = this.args.minRange;

    if (startDate && endDate) {
      let minRangeAndNights = moment.range(startDate, endDate).diff('day') + (this.areMinRangeNights ? 1 : 0);

      if (minRangeAndNights <= minRange) {
        alert(`Sorry, the minimum amount of days to select is ${minRange}`);
        this.start = null;
        this.end = null;
        return false;
      }
    }

    if (!allowDisabledInRange && ((isArray(disabledRanges) && !isEmpty(disabledRanges)) || (isArray(specialRanges) && !isEmpty(specialRanges) && endDate))) {
      let selectedRange = moment.range(startDate, endDate);

      let disabledSpecialRanges = specialRanges ? specialRanges.filter(
        (sro) => sro.isDisabled && normalizeSRPSameDay(sro).intersect(selectedRange)
      ) : null;

      let disabledRangesBetween = disabledRanges ? disabledRanges.filter((disabledRange) =>
        disabledRange.intersect(selectedRange)
      ) : null;

      if ((disabledRangesBetween && disabledRangesBetween.length) || (disabledSpecialRanges && disabledSpecialRanges.length)) {
        alert('Sorry, selecting dates with unavailable days in between is not allowed');
        this.start = null;
        this.end = null;
        return false;
      }
    }

    this.start = startDate;
    this.end = endDate;
    this.isSelecting = false;

    if (this.args.didSelect) {
      this.args.didSelect(startDate, endDate);
    }

    if (applyAction) {
      let applyAfterRange = this.applyAfterRange;

      if (applyAfterRange && isEmpty(endDate)) {
        return false;
      }

      assert('Must pass a "applyAction" action', typeof applyAction === 'function');

      if (!this.useMomentOutput) {
        let outputFormat = this.outputFormat;
        startDate = startDate.format(outputFormat);
        endDate = endDate === null && !applyAfterRange ? null : endDate.format(outputFormat);
      }

      applyAction(startDate, endDate, dropdown);

      if (this.closeAfterApply && this.isDropdown) {
        if (this.closeAfterRange && isEmpty(endDate)) {
          return;
        }
        next(this, () => {
          if (!(this.isDestroying || this.isDestroyed)) {
            dropdown.actions.close();
          }
        });
      }
    }
  }

  @action
  reset() {
    this.start = null;
    this.end = null;
    return false;
  }

  @action
  changeCenter(amount, type) {
    let calendars = this.calendars;
    let startRangeCenter = calendars.firstObject.center;

    if (startRangeCenter && startRangeCenter.isValid()) {
      calendars.forEach((calendar) => {
        calendar.center = calendar.center.clone().add(amount, type);
      });

      this.monthRange = moment.range(calendars.firstObject.center, calendars.lastObject.center);
      this._checkNavegability();
    }
  }

  _setCalendars(startDate) {
    let calendars = A();
    let numberOfMonths = this.numberOfMonths;

    let start = startDate ? moment(startDate) : (this.start ? moment(this.start) : null);
    let minDate = this.minDate ? moment(this.minDate) : null;
    let startMonth = null;

    if (start && start.isValid()) {
      startMonth = start;
    }
    else if (minDate && minDate.isValid()) {
      startMonth = minDate;
    }
    else {
      startMonth = moment();
    }

    if (!startMonth || !startMonth.isValid()) {
      startMonth = moment();
    }

    if (!minDate || !minDate.isValid()) {
      minDate = moment().subtract(100, 'years');
    }

    if (!this.updateCenter) {
      let staticCenterStartDate = minDate.startOf('month');
      let staticCenterEndDate = minDate.clone().add(numberOfMonths - 1, 'month');
      let staticCenterRange = moment.range(staticCenterStartDate, staticCenterEndDate);

      this.monthRange = staticCenterRange;

      for (let month of staticCenterRange.by('months')) {
        calendars.pushObject({
          center: month,
          ref: null
        });
      }
    }
    else {
      let startMonthDate = startMonth.startOf('month');
      let endMonthDate = startMonth.clone().add(numberOfMonths - 1, 'month');

      let monthRange = moment.range(startMonthDate, endMonthDate);

      this.monthRange = monthRange;

      for (let month of monthRange.by('months')) {
        calendars.pushObject({
          center: month,
          ref: null
        });
      }
    }

    this.calendars = calendars;
  }

  _checkNavegability() {
    let minDate = this.minDate;
    let maxDate = this.maxDate;
    let monthRange = this.monthRange.clone();

    if (monthRange) {
      if (minDate) {
        this.disableNavBack = monthRange.start.isBefore(minDate);
      }
      if (maxDate) {
        this.disableNavForth = monthRange.end.endOf('month').isAfter(maxDate);
      }
    }
  }

  _initSelection() {
    let start = this.start;
    let end = this.end;
    let inputFormat = this.inputFormat;

    if (this.useMomentInput) {
      start = start && start.isValid() ? start.format(inputFormat) : null;
      end = end && end.isValid() ? end.format(inputFormat) : null;
    }
    else {
      start = start ? moment(start, inputFormat) : null;
      end = end ? moment(end, inputFormat) : null;
    }

    if (start && end) {
      this.start = start;
      this.end = end;
    }
  }

  _registerCalendar() {
    if (typeof window !== 'undefined') {
      window.__calendarPickers = window.__calendarPickers || {};
      window.__calendarPickers[this.guid] = this;
    }

    const registerCalendar = this.args.registerAPI;
    if (registerCalendar) {
      registerCalendar(this);
    }
  }

  _unregisterCalendar() {
    if (typeof window !== 'undefined') {
      delete window.__calendarPickers[this.guid];
    }

    const unregisterCalendar = this.args.unregisterAPI;
    if (unregisterCalendar) {
      unregisterCalendar(this);
    }
  }

  _formatDate(date) {
    if (typeof date.format === 'function') {
      return moment(date.format());
    }
    return moment(date);
  }
}
