import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';
import moment from 'moment';

moduleForComponent('od-ddpicker', 'Integration | Component | od ddpicker', {
  integration: true,
  before() {
    window['moment-range'].extendMoment(moment);
  }
});

test('it renders', function(assert) {
  this.render(hbs`{{od-ddpicker}}`);
  assert.equal(this.$().text().trim(), '');
});
