import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';

module('power-calendar-range/days', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    await render(hbs`
      {{#power-calendar-range as |calendar|}}
        {{calendar.Days}}
      {{/power-calendar-range}}
    `);

    assert.dom('.ember-power-calendar-weekday').exists({ count: 7});
  });
});
