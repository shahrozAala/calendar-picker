import moment from 'moment';
import hbs from 'htmlbars-inline-precompile';
import { moduleForComponent, test } from 'ember-qunit';

moduleForComponent('power-calendar-range', 'Integration | Component | power calendar range', {
  integration: true
});

test('it renders', function(assert) {
  this.render(hbs`{{power-calendar-range}}`);

  let expected = moment().format('MMMM YYYY');
  assert.equal(this.$('.ember-power-calendar-nav-title').text().trim(), expected);
});
