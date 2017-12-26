import { 
  normalizeRange,
  normalizeSRPSameDay
} from 'calendar-picker/utils/cp-utils';
import { module, test } from 'qunit';
import moment from 'moment';

let range;

module('Unit | Utility | cp utils', {
  before() {
    window['moment-range'].extendMoment(moment);
    
    range = moment.range(
      moment('2017-12-25 13:29:22.000'),
      moment('2017-12-31 13:31:21.000')
    );
  }
});

test('it normalizes a given range', function(assert) {
  let result = normalizeRange(range);

  assert.equal(result.start.toString(), "Mon Dec 25 2017 00:00:00 GMT+0000");
  assert.equal(result.end.toString(), "Sun Dec 31 2017 00:00:00 GMT+0000");
});

test('it normalizes a given a SRO (Special Range Object), with enabled same day pick', function(assert) {

  let sro = {
    id: range.start.format('YYYY-MM-DD'),
    range: range,
    name: 'test',
    class: 'test-day',
    isDisabled: true,
    canSameDayPickStart: true,
    canSameDayPickEnd: true
  };

  let result = normalizeSRPSameDay(sro);

  assert.equal(result.start.toString(), "Tue Dec 26 2017 00:00:00 GMT+0000");
  assert.equal(result.end.toString(), "Sat Dec 30 2017 00:00:00 GMT+0000");
});
