import moment from 'moment';
import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';

module('od-ddpicker', 'Integration | Component | od ddpicker', function(hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function() {
    window['moment-range'].extendMoment(moment);
  });

  test('it renders', async function(assert) {
    await render(hbs`
      {{od-ddpicker}}
    `);

    assert.dom(this.element).hasAnyText();
  });
});
