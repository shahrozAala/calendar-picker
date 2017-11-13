import hbs from 'htmlbars-inline-precompile';
import { moduleForComponent, test } from 'ember-qunit';

moduleForComponent('power-calendar-range/days', 'Integration | Component | power calendar range/days', {
  integration: true
});

test('it renders', async function(assert) {

  await this.render(hbs`
    {{#power-calendar-range as |calendar|}}
      {{calendar.days}}
    {{/power-calendar-range}}
  `);

  assert.equal(this.$('.ember-power-calendar-weekday').length, 7);
});
