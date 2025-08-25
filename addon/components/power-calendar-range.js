import PowerCalendarRange from 'ember-power-calendar/components/power-calendar-range';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { isBlank } from '@ember/utils';
import { htmlSafe } from '@ember/template';

export default class OdCalendarRangeComponent extends PowerCalendarRange {
  @tracked calendarStyle = null;

  get style() {
    if (!isBlank(this.calendarStyle) && this.calendarStyle) {
      return htmlSafe(this.calendarStyle);
    }
    return null;
  }

  constructor() {
    super(...arguments);
    this.exposeCalendar = this;
  }

  @action
  setupElement(element) {
    if (typeof this.args.onInsertElement === 'function') {
      this.args.onInsertElement(this, element);
    }
  }
}
