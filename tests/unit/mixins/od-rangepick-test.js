import EmberObject from '@ember/object';
import OdRangepickMixin from 'calendar-picker/mixins/od-rangepick';
import { module, test } from 'qunit';

module('Unit | Mixin | od rangepick');

// Replace this with your real tests.
test('it works', function(assert) {
  let OdRangepickObject = EmberObject.extend(OdRangepickMixin);
  let subject = OdRangepickObject.create();
  assert.ok(subject);
});
