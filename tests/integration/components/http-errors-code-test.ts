import type EngineInstance from '@ember/engine/instance';
import Service from '@ember/service';
import { click, render } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

class CSChat extends Service {
  openTicket = sinon.stub();
}

module('Integration | Component | http-errors-code', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks);

  hooks.beforeEach(function () {
    this.owner.register('service:cs-chat', CSChat);
    this.csChat = this.owner.lookup('service:cs-chat');
  });

  ['404', '500', 'default'].forEach((statusCode) => {
    test('it renders w/ the right title & subtitle', async function (assert) {
      this.httpError = statusCode;

      await render(hbs`<HttpErrorsCode @httpError={{this.httpError}} />`);

      assert
        .dom('[data-control-name="http-error-code-title"]')
        .hasText(this.intl.t(`upf_utils.errors.${statusCode}.title`));
      assert
        .dom('[data-control-name="http-error-code-subtitle"]')
        .hasText(this.intl.t(`upf_utils.errors.${statusCode}.subtitle`));
    });
  });

  module('404 error', function () {
    module('hints', function () {
      test('by default, the right hints are displayed', async function (assert) {
        await render(hbs`<HttpErrorsCode @httpError="404" />`);
        assert.dom('[data-control-name="http-error-code-hints"] > div').exists({ count: 2 });
        assert.dom('[data-control-name="http-error-code-hints"] > div:first-child i.far').hasClass('fa-unlink');
        assert
          .dom('[data-control-name="http-error-code-hints"] > div:first-child')
          .hasText(this.intl.t('upf_utils.errors.404.hints.url_accuracy_check'));
        assert.dom('[data-control-name="http-error-code-hints"] > div:last-child i.far').hasClass('fa-key');
        assert
          .dom('[data-control-name="http-error-code-hints"] > div:last-child')
          .hasText(this.intl.t('upf_utils.errors.404.hints.authorization_check'));
      });

      test('with creator context, the right hints are displayed', async function (assert) {
        await render(hbs`<HttpErrorsCode @httpError="404" @hintContext="creator" />`);
        assert.dom('[data-control-name="http-error-code-hints"] > div').exists({ count: 1 });
        assert.dom('[data-control-name="http-error-code-hints"] > div:first-child i.far').hasClass('fa-unlink');
        assert
          .dom('[data-control-name="http-error-code-hints"] > div:first-child')
          .hasText(this.intl.t('upf_utils.errors.404.hints.url_accuracy_check'));
      });
    });

    test('the right actions are displayed', async function (assert) {
      const redirectStub = sinon.stub(window, 'open');

      await render(hbs`<HttpErrorsCode @httpError="404" />`);
      assert.dom('.upf-btn').exists({ count: 2 });
      assert.dom('.upf-btn.upf-btn--default').exists();
      assert.dom('.upf-btn.upf-btn--default i.far').hasClass('fa-comment');
      assert.dom('.upf-btn.upf-btn--default').hasText(this.intl.t('upf_utils.errors.404.contact_support'));
      assert.dom('.upf-btn.upf-btn--primary').exists();
      assert.dom('.upf-btn.upf-btn--primary i.far').hasClass('fa-arrow-left');
      assert.dom('.upf-btn.upf-btn--primary').hasText(this.intl.t('upf_utils.errors.404.cta'));

      await click('.upf-btn.upf-btn--default');
      assert.ok(this.csChat.openTicket.calledOnceWithExactly(this.intl.t('upf_utils.errors.404.support_message')));
      await click('.upf-btn.upf-btn--primary');
      assert.ok(redirectStub.calledOnceWithExactly('/', '_self'));
      redirectStub.restore();
    });
  });

  module('500 error', function () {
    test('the right hints are displayed', async function (assert) {
      await render(hbs`<HttpErrorsCode @httpError="500" />`);
      assert.dom('[data-control-name="http-error-code-hints"] > div').exists({ count: 2 });
      assert.dom('[data-control-name="http-error-code-hints"] > div:first-child i.far').hasClass('fa-bug');
      assert
        .dom('[data-control-name="http-error-code-hints"] > div:first-child')
        .hasText(this.intl.t('upf_utils.errors.500.hints.technical_issue'));
      assert.dom('[data-control-name="http-error-code-hints"] > div:last-child i.far').hasClass('fa-life-ring');
      assert
        .dom('[data-control-name="http-error-code-hints"] > div:last-child')
        .hasText(this.intl.t('upf_utils.errors.500.hints.contact_support'));
    });

    test('the right actions are displayed', async function (assert) {
      const redirectStub = sinon.stub(window, 'open');

      await render(hbs`<HttpErrorsCode @httpError="500" />`);
      assert.dom('.upf-btn').exists({ count: 2 });
      assert.dom('.upf-btn.upf-btn--default').exists();
      assert.dom('.upf-btn.upf-btn--default i.far').hasClass('fa-comment');
      assert.dom('.upf-btn.upf-btn--default').hasText(this.intl.t('upf_utils.errors.500.contact_support'));
      assert.dom('.upf-btn.upf-btn--primary').exists();
      assert.dom('.upf-btn.upf-btn--primary i.far').hasClass('fa-redo');
      assert.dom('.upf-btn.upf-btn--primary').hasText(this.intl.t('upf_utils.errors.500.cta'));

      await click('.upf-btn.upf-btn--default');
      assert.ok(this.csChat.openTicket.calledOnceWithExactly(this.intl.t('upf_utils.errors.500.support_message')));
      await click('.upf-btn.upf-btn--primary');
      assert.ok(redirectStub.calledOnceWithExactly(location.href, '_self'));
      redirectStub.restore();
    });
  });

  module('default error', function () {
    test('the right hints are displayed', async function (assert) {
      await render(hbs`<HttpErrorsCode @httpError="default" />`);
      assert.dom('[data-control-name="http-error-code-hints"] > div').exists({ count: 2 });
      assert.dom('[data-control-name="http-error-code-hints"] > div:first-child i.far').hasClass('fa-bug');
      assert
        .dom('[data-control-name="http-error-code-hints"] > div:first-child')
        .hasText(this.intl.t('upf_utils.errors.default.hints.technical_issue'));
      assert.dom('[data-control-name="http-error-code-hints"] > div:last-child i.far').hasClass('fa-life-ring');
      assert
        .dom('[data-control-name="http-error-code-hints"] > div:last-child')
        .hasText(this.intl.t('upf_utils.errors.default.hints.contact_support'));
    });

    test('the right actions are displayed', async function (assert) {
      const redirectStub = sinon.stub(window, 'open');

      await render(hbs`<HttpErrorsCode @httpError="default" />`);
      assert.dom('.upf-btn').exists({ count: 2 });
      assert.dom('.upf-btn.upf-btn--default').exists();
      assert.dom('.upf-btn.upf-btn--default i.far').hasClass('fa-comment');
      assert.dom('.upf-btn.upf-btn--default').hasText(this.intl.t('upf_utils.errors.default.contact_support'));
      assert.dom('.upf-btn.upf-btn--primary').exists();
      assert.dom('.upf-btn.upf-btn--primary i.far').hasClass('fa-arrow-left');
      assert.dom('.upf-btn.upf-btn--primary').hasText(this.intl.t('upf_utils.errors.default.cta'));

      await click('.upf-btn.upf-btn--default');
      assert.ok(this.csChat.openTicket.calledOnceWithExactly(this.intl.t('upf_utils.errors.default.support_message')));
      await click('.upf-btn.upf-btn--primary');
      assert.ok(redirectStub.calledOnceWithExactly(location.href, '_self'));
      redirectStub.restore();
    });
  });

  test('When cs-chat button is missing, there is no Contact support button', async function (assert) {
    (this.owner as unknown as EngineInstance).unregister('service:cs-chat');
    await render(hbs`<HttpErrorsCode @httpError="default" />`);
    assert.dom('.upf-btn').exists({ count: 1 });
    assert.dom('.upf-btn.upf-btn--default').doesNotExist();
  });
});
