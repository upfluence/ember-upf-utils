import { getOwner } from '@ember/application';
import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';

import type { IntlService } from 'ember-intl';

interface HTTPErrorsCodeArgs {
  httpError: '404' | '500' | 'default';
  hintContext: 'default' | 'creator';
}

export default class extends Component<HTTPErrorsCodeArgs> {
  @service declare intl: IntlService;

  csChat?: any;

  self = location.href;

  constructor(owner: unknown, args: HTTPErrorsCodeArgs) {
    super(owner, args);

    // We have been dealing w/ a bad design here which is that CSChat is defined in ember-identity and not in
    // ember-upf-utils. It actually works because we are 100% sure that it will be present in the context of one of our
    // running apps.
    this.csChat = getOwner(this)!.lookup('service:cs-chat');
  }

  get errorHints(): { icon: string; label: string }[] {
    if (this.args.httpError === '404')
      return [
        {
          icon: 'fa-unlink',
          label: this.intl.t('upf_utils.errors.404.hints.url_accuracy_check')
        },
        ...(this.args.hintContext !== 'creator'
          ? [
              {
                icon: 'fa-key',
                label: this.intl.t('upf_utils.errors.404.hints.authorization_check')
              }
            ]
          : [])
      ];

    return [
      {
        icon: 'fa-bug',
        label: this.intl.t('upf_utils.errors.500.hints.technical_issue')
      },
      {
        icon: 'fa-life-ring',
        label: this.intl.t('upf_utils.errors.500.hints.contact_support')
      }
    ];
  }

  @action
  openSupportChannel(event: PointerEvent): void {
    event.stopPropagation();
    this.csChat?.openTicket(this.intl.t(`upf_utils.errors.${this.args.httpError}.support_message`));
  }

  @action
  goBack(): void {
    window.open(this.args.httpError === '404' ? '/' : this.self, '_self');
  }
}
