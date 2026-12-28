import EmberObject from '@ember/object';
import { click, fillIn, findAll, render, settled, triggerEvent, typeIn, type TestContext } from '@ember/test-helpers';

import type { FormInstance } from '@upfluence/oss-components/services/form-manager';
import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import {
  AutocompleteHandlerServiceMock,
  createMockPlaceResult,
  createSampleAddressComponents
} from '@upfluence/ember-upf-utils/test-support/services/autocomplete-handler';

module('Integration | Component | utils/address-form', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks);

  hooks.beforeEach(function () {
    this.owner.register('service:autocomplete-handler', AutocompleteHandlerServiceMock);
    this.address = EmberObject.create({
      firstName: 'iam',
      lastName: 'groot',
      address1: 'iam',
      address2: 'groot',
      city: 'foo',
      state: 'groot',
      countryCode: 'US',
      zipcode: 'iam',
      phone: '+3348408934'
    } as object);

    this.onChange = sinon.stub();
    this.onFormSetup = (formInstance: FormInstance) => (this.formInstance = formInstance);
  });

  module('@focus paramter', (hooks) => {
    hooks.beforeEach(function () {
      this.address = EmberObject.create({
        firstName: '',
        lastName: '',
        address1: '',
        address2: '',
        city: '',
        state: '',
        countryCode: '',
        zipcode: '',
        phone: ''
      } as object);
    });

    test('It focuses the first name input when @focus is set to first-name', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="first-name" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-first-name"] input').isFocused();
    });

    test('It focuses the last name input when @focus is set to last-name', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="last-name" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-last-name"] input').isFocused();
    });

    test('It focuses the address1 input when @focus is set to line1', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="line1" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-address1"] input').isFocused();
    });

    test('It focuses the address2 input when @focus is set to line2', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="line2" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-address2"] input').isFocused();
    });

    test('It focuses the city input when @focus is set to city', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="city" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-city"] input').isFocused();
    });

    test('It focuses the state input when @focus is set to state', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="state" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-state"] input').isFocused();
    });

    test('It focuses the zipcode input when @focus is set to zipcode', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="zipcode" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-zipcode"] input').isFocused();
    });

    test('It focuses the phone input when @focus is set to phone', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="phone" @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-phone"] input').isFocused();
    });

    test('it opens the country select when @focus is set to country', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @focus="country" @onChange={{this.onChange}} />`
      );
      assert.dom('.upf-infinite-select').exists();
    });
  });

  test('It renders and calls the onChange action when setting up the component', async function (assert) {
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}}
                              @onChange={{this.onChange}} />`
    );
    assert.dom('[data-control-name="address-form"]').exists();
    assert.ok(this.onChange.calledOnceWith(this.address, true));
  });

  test('it uses the standardized address labels and placeholders', async function (assert) {
    this.address.countryCode = '';

    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
    );

    const labels = findAll('label').map((label) => label.textContent?.replace('*', '').trim());

    assert.ok(labels.includes('First name'));
    assert.dom('[data-control-name="address-form-first-name"] input').hasAttribute('placeholder', 'e.g., John');
    assert.ok(labels.includes('Last name'));
    assert.dom('[data-control-name="address-form-last-name"] input').hasAttribute('placeholder', 'e.g., Doe');
    assert.dom('[data-control-name="address-form-phone"] input').hasAttribute('placeholder', 'e.g., 555 123 4567');
    assert.ok(labels.includes('Address line 1'));
    assert
      .dom('[data-control-name="address-form-address1"] input')
      .hasAttribute('placeholder', 'e.g., 123 Market Street');
    assert.ok(labels.includes('Address line 2'));
    assert
      .dom('[data-control-name="address-form-address2"] input')
      .hasAttribute('placeholder', 'e.g., Apt 4B, Building C');
    assert.dom('[data-control-name="address-form-country"] .upf-input').hasText('Select country');
    assert.ok(labels.includes('City'));
    assert.dom('[data-control-name="address-form-city"] input').hasAttribute('placeholder', 'e.g., San Francisco');
    assert.ok(labels.includes('State/Province'));
    assert.dom('[data-control-name="address-form-state"] input').hasAttribute('placeholder', 'e.g., California');
    assert.ok(labels.includes('Postal code'));
    assert.dom('[data-control-name="address-form-zipcode"] input').hasAttribute('placeholder', 'e.g., 94103');
  });

  module('When a form instance is provided', function () {
    test('an empty phone number reports a required error instead of a format error', async function (assert) {
      this.address.phone = '';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} />`
      );

      assert.false(this.formInstance.validateForm());
      const errors = this.formInstance.getErrors();
      assert.strictEqual(errors['phone.submit']?.kind, 'blank');
      assert.notOk(errors['phone.format.submit']);
    });

    test('it keeps an existing phone value without initializing the phone selector', async function (assert) {
      const savedPhone = this.address.phone;

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      assert.dom('[data-control-name="address-form-phone"] input').hasValue('');
      assert.strictEqual(this.address.phone, savedPhone);
      assert.true(this.formInstance.validateForm());
    });

    test('it validates required fields on submission and displays inline feedback', async function (assert) {
      this.address.firstName = '';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      assert.false(this.formInstance.validateForm());
      assert.strictEqual(this.formInstance.getErrors()['firstName.submit']?.message.value, 'This field is required.');
    });

    test('it keeps address line 2 optional', async function (assert) {
      this.address.address2 = '';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );

      assert.true(this.formInstance.validateForm());
      assert.notOk(this.formInstance.getErrors()['address2.submit']);
    });

    test('it validates short address lines on blur', async function (assert) {
      this.address.address1 = 'a';
      this.address.phone = 'ext. 12';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );
      await triggerEvent('[data-control-name="address-form-address1"] input', 'blur');

      assert.strictEqual(
        this.formInstance.getErrors()['address1.format.blur']?.message.value,
        'Invalid format. Make sure the value is correct.'
      );
      assert.notOk(this.formInstance.getErrors()['phone.format.blur']);
    });

    test('it rejects an invalid phone number in the basic input', async function (assert) {
      this.address.phone = 'call me';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}} @useGoogleAutocomplete={{false}} />`
      );
      await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');

      assert.strictEqual(this.formInstance.getErrors()['phone.format.blur']?.kind, 'invalid');
      assert
        .dom('[data-control-name="address-form-phone"] + span')
        .hasText('Invalid format. Make sure the value is correct.');
      assert.false(this.formInstance.validateForm());
      assert.ok(this.onChange.lastCall.calledWith(this.address, false));
    });

    test('it preserves an existing phone number and rejects its format on submission', async function (assert) {
      this.address.phone = '+1 555 ext 12';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );

      assert.dom('[data-control-name="address-form-phone"] input').hasValue('+1 555 ext 12');
      assert.notOk(this.formInstance.getErrors()['phone.format.blur']);
      assert.false(this.formInstance.validateForm());
      assert.strictEqual(this.formInstance.getErrors()['phone.submit']?.kind, 'invalid');
    });

    test('it accepts phone numbers with digits, an optional leading plus, and allowed separators', async function (assert) {
      assert.expect(28);

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}} @useGoogleAutocomplete={{false}} />`
      );

      for (const phone of [
        '123-4567',
        '123456789',
        '+123456789',
        '+1 555 123 4567',
        '+1 (415) 555-2671',
        '415.555.2671',
        '+12345678901234567890'
      ]) {
        await fillIn('[data-control-name="address-form-phone"] input', phone);
        await triggerEvent('[data-control-name="address-form-phone"] input', 'keyup');
        await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');

        assert.notOk(this.formInstance.getErrors()['phone.format.blur'], phone);
        assert.true(this.formInstance.validateForm(), phone);
        assert.notOk(this.formInstance.getErrors()['phone.submit'], phone);
        assert.ok(this.onChange.lastCall.calledWith(this.address, true), phone);
      }
    });

    test('it rejects invalid phone numbers on blur and submission', async function (assert) {
      assert.expect(24);

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}} @useGoogleAutocomplete={{false}} />`
      );

      for (const phone of ['+', '12+34', '123-45', '123456', '123456789012345678901', 'ext. 12']) {
        await fillIn('[data-control-name="address-form-phone"] input', phone);
        await triggerEvent('[data-control-name="address-form-phone"] input', 'keyup');
        await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');

        assert.strictEqual(this.formInstance.getErrors()['phone.format.blur']?.kind, 'invalid', phone);
        assert.false(this.formInstance.validateForm(), phone);
        assert.strictEqual(this.formInstance.getErrors()['phone.submit']?.kind, 'invalid', phone);
        assert.ok(this.onChange.lastCall.calledWith(this.address, false), phone);
      }
    });

    test('an empty basic phone input reports a required error instead of a format error', async function (assert) {
      this.address.phone = '';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );

      assert.false(this.formInstance.validateForm());
      assert.strictEqual(this.formInstance.getErrors()['phone.submit']?.kind, 'blank');
      assert.notOk(this.formInstance.getErrors()['phone.format.blur']);
    });

    test('it validates country code length on submission', async function (assert) {
      this.address.countryCode = 'USA';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );

      assert.false(this.formInstance.validateForm());
      assert.strictEqual(this.formInstance.getErrors()['countryCode.format.submit']?.kind, 'invalid');
    });

    test('it validates postal codes longer than the previous limit on blur', async function (assert) {
      this.address.zipcode = '1'.repeat(256);

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );
      await triggerEvent('[data-control-name="address-form-zipcode"] input', 'blur');

      assert.strictEqual(this.formInstance.getErrors()['zipcode.format.blur']?.kind, 'invalid');
    });

    test('it clears a field error when the user starts typing in that field', async function (assert) {
      this.address.firstName = '';
      this.address.address1 = 'a';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @useGoogleAutocomplete={{false}} />`
      );

      await triggerEvent('[data-control-name="address-form-address1"] input', 'blur');
      await triggerEvent('form', 'submit');
      assert.ok(this.formInstance.getErrors()['firstName.submit']);
      assert.dom('[data-control-name="address-form-first-name"] + span').hasText('This field is required.');

      await typeIn('[data-control-name="address-form-first-name"] input', 'J', { delay: 0 });
      assert.notOk(this.formInstance.getErrors()['firstName.submit']);
      assert.dom('[data-control-name="address-form-first-name"] + span').doesNotExist();

      await typeIn('[data-control-name="address-form-address1"] input', 'b', { delay: 0 });
      assert.notOk(this.formInstance.getErrors()['address1.submit']);
    });
  });

  module('When form callbacks are provided', function () {
    test('it creates a form instance and forwards its submit result', async function (assert) {
      this.onFormSetup = sinon.stub();
      this.onFormSubmit = sinon.stub();

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onFormSubmit={{this.onFormSubmit}} @useGoogleAutocomplete={{false}} />`
      );

      const formInstance = this.onFormSetup.firstCall.args[0];
      assert.ok(formInstance);
      assert.true(formInstance.validateForm());
      assert.deepEqual(formInstance.getErrors(), {});

      await triggerEvent('form', 'submit');
      assert.ok(this.onFormSubmit.calledWith(true));
    });
  });

  test('onChange action is called with truthy validity check when all fields are filled', async function (assert) {
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
    );

    await typeIn('[data-control-name="address-form-city"] input', 'f', {
      delay: 0
    });
    await click('[data-control-name="address-form-state"] .upf-input');
    await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');
    assert.ok(this.onChange.calledWith(this.address, true));
  });

  module('Phone number input', function () {
    test('It is hidden if @hidePhoneNumber is truthy', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @hidePhoneNumber={{true}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-phone"]').doesNotExist();
    });

    test('It displays the nice phone number input if the right arg is passed', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-phone"]').hasClass('phone-number-container');
    });

    test('It displays a basic input field for the phone number if the dedicated arg is falsy', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{false}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      assert.dom('[data-control-name="address-form-phone"]').hasClass('oss-input-container');
    });

    test('it preserves the stored phone value in the basic input', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{false}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );

      assert.dom('[data-control-name="address-form-phone"] input').hasValue('+3348408934');
    });

    test('phone input format errors are added to the form feedback', async function (assert) {
      this.address.phone = '';

      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}} @useGoogleAutocomplete={{false}}
                                @usePhoneNumberInput={{true}} />`
      );
      await typeIn('[data-control-name="address-form-phone"] input', '+8', {
        delay: 0
      });
      await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');
      assert.ok(this.onChange.calledWith(this.address, false));
      assert.strictEqual(this.formInstance.getErrors()['phone.format.blur']?.kind, 'invalid');
    });

    module('When the phone number input is used', function (hooks) {
      hooks.beforeEach(function () {
        this.address.phone = '';
      });

      test('it rejects a phone number that is too short on blur and submission', async function (this: TestContext, assert) {
        await render(
          hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}}
                                  @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} />`
        );

        await typeIn('[data-control-name="address-form-phone"] input', '41555', { delay: 0 });
        await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');

        assert
          .dom('[data-control-name="address-form-phone"] .font-color-error-500')
          .hasText(this.owner.lookup('service:intl').t('oss-components.forms.errors.invalid_format'));
        assert.true(this.onChange.lastCall.calledWithExactly(this.address, false));
        assert.false(this.formInstance.validateForm());
      });

      test('it accepts a complete phone number', async function (this: TestContext, assert) {
        await render(
          hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}}
                                  @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} />`
        );

        await typeIn('[data-control-name="address-form-phone"] input', '4155550134', { delay: 0 });
        await triggerEvent('[data-control-name="address-form-phone"] input', 'blur');

        assert.dom('[data-control-name="address-form-phone"] .font-color-error-500').doesNotExist();
        assert.true(this.onChange.lastCall.calledWithExactly(this.address, true));
        assert.true(this.formInstance.validateForm());
      });
    });
  });

  module('If selected country has provinces/states linked', () => {
    test('the country and state dropdowns display a search placeholder', async function (assert) {
      await render(hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} />`);

      await click('[data-control-name="address-form-country"] .upf-input');
      assert.dom('.upf-infinite-select--search input').hasAttribute('placeholder', 'Search...');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');

      await click('[data-control-name="address-form-state"] .upf-input');
      assert.dom('.upf-infinite-select--search input').hasAttribute('placeholder', 'Search...');
    });

    test('The state field is mandatory', async function (assert) {
      this.address.state = null;
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');
      assert.ok(this.onChange.firstCall.calledWith(this.address, false));

      await click('[data-control-name="address-form-state"] .upf-input');
      await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');
      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });

    test('The state field is a dropdown with the provinces/states linked to the country', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      await fillIn('[data-control-name="address-form-first-name"] > input', 'John');
      await fillIn('[data-control-name="address-form-last-name"] > input', 'Marston');
      await fillIn('[data-control-name="address-form-address1"] > input', '12 Foo bar');
      await fillIn('[data-control-name="address-form-address2"] > input', 'Apt B');
      await fillIn('[data-control-name="address-form-city"] > input', 'Blackwater');
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');
      await fillIn('[data-control-name="address-form-zipcode"] > input', '3920392');
      await fillIn('[data-control-name="address-form-phone"] > input', '+4153920392');
      await click('[data-control-name="address-form-state"] .upf-input');

      assert.deepEqual(findAll('[data-control-name="address-form-state"] .upf-infinite-select__item').length, 62);
    });

    test('Clicking on a province/state sets the input to the selected value', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');

      await click('[data-control-name="address-form-state"] .upf-input');
      await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');

      assert.strictEqual(this.address.state, 'Alabama');
    });

    test('when all fields and country & province/state are filled, the onChange action is called with truthy validity', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @onChange={{this.onChange}} />`
      );

      await fillIn('[data-control-name="address-form-first-name"] > input', 'John');
      await fillIn('[data-control-name="address-form-last-name"] > input', 'Marston');
      await fillIn('[data-control-name="address-form-address1"] > input', '12 Foo bar');
      await fillIn('[data-control-name="address-form-address2"] > input', 'Apt B');
      await fillIn('[data-control-name="address-form-city"] > input', 'Blackwater');
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');
      await fillIn('[data-control-name="address-form-zipcode"] > input', '3920392');
      await fillIn('[data-control-name="address-form-phone"] > input', '+4153920392');
      await click('[data-control-name="address-form-state"] .upf-input');
      await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');

      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });

    test('when all fields are filled and @hidePhoneNumber is true, the onChange action is called with truthy validity', async function (assert) {
      this.address.phone = null;
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @hidePhoneNumber={{true}}
                                @onChange={{this.onChange}} />`
      );

      await fillIn('[data-control-name="address-form-first-name"] > input', 'John');
      await fillIn('[data-control-name="address-form-last-name"] > input', 'Marston');
      await fillIn('[data-control-name="address-form-address1"] > input', '12 Foo bar');
      await fillIn('[data-control-name="address-form-address2"] > input', 'Apt B');
      await fillIn('[data-control-name="address-form-city"] > input', 'Blackwater');
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');
      await fillIn('[data-control-name="address-form-zipcode"] > input', '3920392');
      await click('[data-control-name="address-form-state"] .upf-input');
      await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');

      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });
  });

  module('If selected country has no provinces/states linked', function (hooks) {
    hooks.beforeEach(async function () {
      this.address.setProperties({
        firstName: 'iam',
        lastName: 'groot',
        address1: 'iam',
        address2: 'groot',
        city: 'iam',
        zipcode: 'iam',
        phone: '+3348408934'
      });
    });

    test('The state field is an text input', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(2)');
      assert.dom('[data-control-name="address-form-state"] .country-selector-container').doesNotExist();
      assert.dom('[data-control-name="address-form-state"]').hasClass('oss-input-container');
    });

    test('onChange action is called with truthy validity check when all fields but the state are filled as it is optional', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(2)');
      assert.dom('[data-control-name="address-form-state"] input').hasValue('');

      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });

    test('onChange action is called with truthy validity check when all fields are filled', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @onChange={{this.onChange}} />`
      );
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(2)');
      await fillIn('[data-control-name="address-form-state"] input', 'Test');
      assert.dom('[data-control-name="address-form-state"] input').hasValue('Test');
      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });
  });

  test('The default country selected is USA', async function (assert) {
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                              @onChange={{this.onChange}} />`
    );

    assert.dom('[data-control-name="address-form-country"] .upf-input').hasText('United States');
  });

  test('When @useGoogleAutocomplete is true, it renders the google autocomplete input', async function (assert) {
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{true}}
                              @onChange={{this.onChange}} />`
    );

    assert.dom('.autocomplete-input-container[data-control-name="address-form-address1"]').exists();
  });

  test('selecting an autocompleted address only clears the errors of the fields it fills', async function (this: TestContext, assert) {
    this.address = EmberObject.create({ countryCode: '', phone: '' } as object);
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}}
                              @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{true}} />`
    );

    this.formInstance.validateForm();
    const autocompleteHandler = this.owner.lookup(
      'service:autocomplete-handler'
    ) as unknown as AutocompleteHandlerServiceMock;
    autocompleteHandler
      .getLoader()
      .getMockAutocompleteInstance()!
      .simulatePlaceSelection(createMockPlaceResult(createSampleAddressComponents({})));
    await settled();

    assert.deepEqual(Object.keys(this.formInstance.getErrors()).sort(), [
      'firstName.submit',
      'lastName.submit',
      'phone.submit'
    ]);
  });

  test('selecting an incomplete autocompleted address keeps the errors of the fields left empty', async function (this: TestContext, assert) {
    this.address = EmberObject.create({ countryCode: '', phone: '' } as object);
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}}
                              @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{true}} />`
    );

    this.formInstance.validateForm();
    const autocompleteHandler = this.owner.lookup(
      'service:autocomplete-handler'
    ) as unknown as AutocompleteHandlerServiceMock;
    autocompleteHandler
      .getLoader()
      .getMockAutocompleteInstance()!
      .simulatePlaceSelection(createMockPlaceResult(createSampleAddressComponents({ city: '', zipcode: '' })));
    await settled();

    assert.deepEqual(Object.keys(this.formInstance.getErrors()).sort(), [
      'city.submit',
      'firstName.submit',
      'lastName.submit',
      'phone.submit',
      'zipcode.submit'
    ]);
  });

  test('pasting a phone number clears the required error', async function (this: TestContext, assert) {
    this.address.phone = '';
    await render(
      hbs`<Utils::AddressForm @address={{this.address}} @onFormSetup={{this.onFormSetup}} @onChange={{this.onChange}}
                              @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}} />`
    );

    this.formInstance.validateForm();
    await triggerEvent('[data-control-name="address-form-phone"] input', 'paste', {
      clipboardData: { getData: () => '4155550134' }
    });

    assert.deepEqual(this.formInstance.getErrors(), {});
  });

  module('When @hideNameAttrs is true', () => {
    test('It hides the first name input', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @hideNameAttrs={{true}} @onChange={{this.onChange}} />`
      );

      assert.dom('[data-control-name="address-form-first-name"] input').doesNotExist();
    });

    test('It hides the last name input', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @usePhoneNumberInput={{true}} @useGoogleAutocomplete={{false}}
                                @hideNameAttrs={{true}} @onChange={{this.onChange}} />`
      );

      assert.dom('[data-control-name="address-form-last-name"] input').doesNotExist();
    });

    test('When all fields are filled, the @onChange action is called with truthy validity', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @hideNameAttrs={{true}}
                                @onChange={{this.onChange}} />`
      );

      await fillIn('[data-control-name="address-form-address1"] > input', '12 Foo bar');
      await fillIn('[data-control-name="address-form-address2"] > input', 'Apt B');
      await fillIn('[data-control-name="address-form-city"] > input', 'Blackwater');
      await click('[data-control-name="address-form-country"] .upf-input');
      await click('[data-control-name="address-form-country"] .upf-infinite-select__item:nth-child(1)');
      await fillIn('[data-control-name="address-form-zipcode"] > input', '3920392');
      await fillIn('[data-control-name="address-form-phone"] > input', '+4153920392');
      await click('[data-control-name="address-form-state"] .upf-input');
      await click('[data-control-name="address-form-state"] .upf-infinite-select__item:nth-child(1)');

      assert.ok(this.onChange.lastCall.calledWith(this.address, true));
    });
  });

  module('When @addressKey is defined', (hooks) => {
    hooks.beforeEach(function () {
      this.address = EmberObject.create({
        firstName: 'iam',
        lastName: 'groot',
        line1: 'iam',
        line2: 'groot',
        city: 'foo',
        state: 'groot',
        countryCode: 'US',
        zipcode: 'iam',
        phone: '+3348408934'
      } as object);
    });

    test('The address line is correctly update', async function (assert) {
      await render(
        hbs`<Utils::AddressForm @address={{this.address}} @useGoogleAutocomplete={{false}} @hideNameAttrs={{true}}
                                @onChange={{this.onChange}} @addressKey="line" />`
      );
      await fillIn('[data-control-name="address-form-address1"] > input', '12 Foo bar');
      await fillIn('[data-control-name="address-form-address2"] > input', 'Apt B');

      assert.strictEqual(this.address.line1, '12 Foo bar');
      assert.strictEqual(this.address.line2, 'Apt B');
    });
  });
});
