import { oneWay } from '@ember/object/computed';
import Component from '@ember/component';
import { computed } from '@ember/object';
import ODRangePick from '../mixins/od-rangepick';
import layout from '../templates/components/od-calendars';

export default Component.extend(ODRangePick, {
  layout,

  classNames: ['od-calendars'],
  attributeBindings: [
    'data-odcals-guid'
  ],

  guid: null,

  'data-odcals-guid': oneWay('guid')

});
