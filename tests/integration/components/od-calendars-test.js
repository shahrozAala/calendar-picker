import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';
import moment from 'moment';

moduleForComponent('od-calendars', 'Integration | Component | od calendars', {
  integration: true,
  before() {
    window['moment-range'].extendMoment(moment);
  }
});

test('it renders', function(assert) {
  this.render(hbs`{{od-calendars}}`);
  assert.notEqual(this.$().text().trim(), '');
});

test('it can handle null date range', function(assert) {
  this.render(hbs`{{od-calendars specialRanges=null}}`);
  assert.notEqual(this.$().text().trim(), '');
});
