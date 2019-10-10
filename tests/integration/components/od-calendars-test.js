import moment from 'moment';
import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';

module('Integration | Component | od calendars', function(hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function() {
    window['moment-range'].extendMoment(moment);
  });

  test('it renders', async function(assert) {
    await render(hbs`
      {{od-calendars}}
    `);

    assert.dom(this.element).hasAnyText();
  });

  test('it can handle null date range', async function(assert) {
    await render(hbs`
      {{od-calendars specialRanges=null}}
    `);

    assert.dom(this.element).hasAnyText();
  });
});
