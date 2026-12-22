import Service, { service } from '@ember/service';
import type { SafeString } from '@ember/template';

import { Observable } from '@upfluence/hyperevents/helpers/observable';
import EventsService, { ResourceEvent, prefixPath } from '@upfluence/hyperevents/services/events-service';
import ToastService, { ToastOptions } from '@upfluence/oss-components/services/toast';
import { IntlService } from 'ember-intl';

type NotificationEvent = {
  resource: string;
  payload: {
    notification_type: string;
    timestamp: number;
    data: any;
    read: boolean;
  };
};

type RenderedNotification = {
  title: string;
  message: string;
  type: string;
  avatarUrl?: string;
};

function renderNotificationMessage(message: string | SafeString, title: string): RenderedNotification {
  return {
    title,
    message: message as string,
    type: 'info'
  };
}

function renderNotificationErrorMessage(message: string | SafeString, title: string): RenderedNotification {
  return {
    title,
    message: message as string,
    type: 'error'
  };
}

function renderNotificationMessageWithAvatar(
  message: string | SafeString,
  title: string,
  avatarUrl: string
): RenderedNotification {
  return {
    title,
    message: message as string,
    type: 'info',
    avatarUrl
  };
}

type NotificationRendererMap = {
  [key: string]: (data: any, intl?: IntlService) => RenderedNotification;
};

const renderersByNotificationType: NotificationRendererMap = {
  email_received: (data: any, intl: IntlService) =>
    renderNotificationMessageWithAvatar(
      intl.t('upf_utils.notifications.email_received.description', {
        influencer_name: data.influencer_name,
        entity_url: data.entity_url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.email_received.title'),
      data.influencer_avatar
    ),
  direct_message_received: (data: any, intl: IntlService) =>
    renderNotificationMessageWithAvatar(
      intl.t('upf_utils.notifications.direct_message_received.description', {
        influencer_name: data.influencer_name,
        entity_url: data.entity_url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.direct_message_received.title'),
      data.influencer_avatar
    ),
  publishr_application_received: (data: any, intl: IntlService) =>
    renderNotificationMessageWithAvatar(
      intl.t('upf_utils.notifications.publishr_application_received.description', {
        influencer_name: data.influencer_name,
        campaign_name: data.campaign_name,
        url: data.url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.publishr_application_received.title'),
      data.influencer_avatar
    ),
  publishr_draft_created: (data: any, intl: IntlService) =>
    renderNotificationMessageWithAvatar(
      intl.t('upf_utils.notifications.publishr_draft_created.description', {
        influencer_name: data.influencer_name,
        campaign_name: data.campaign_name,
        url: data.url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.publishr_draft_created.title'),
      data.influencer_avatar
    ),
  list_recommendation: (data: any, intl: IntlService) =>
    renderNotificationMessage(
      intl.t('upf_utils.notifications.list_recommendation.description', {
        count: data.count,
        list_name: data.list_name,
        url: data.url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.list_recommendation.title')
    ),
  thread_failure_summary: (data: any, intl: IntlService) =>
    renderNotificationErrorMessage(
      intl.t('upf_utils.notifications.thread_failure_summary.description', {
        mailing_url: data.mailing_url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.thread_failure_summary.title')
    ),
  credential_disconnected: (data: any, intl: IntlService) =>
    renderNotificationErrorMessage(
      intl.t('upf_utils.notifications.credential_disconnected.description', {
        integration_name: data.integration_name,
        integration_url: data.integration_url,
        htmlSafe: true
      }),
      intl.t('upf_utils.notifications.credential_disconnected.title')
    )
};

export default class ActivityWatcher extends Service {
  @service declare eventsService: EventsService;
  @service declare toast: ToastService;
  @service declare intl: IntlService;

  declare private _observer: Observable<ResourceEvent> | null;

  watch(): void {
    if (this._observer) return;

    this._observer = this.eventsService.watch(prefixPath('/notification'));
    this._observer.subscribe((notificationEvent: NotificationEvent) => {
      this.processEvent(notificationEvent);
    });
  }

  unwatch(): void {
    if (!this._observer) return;

    this._observer.unsubscribe();
    this._observer = null;
  }

  private processEvent(notificationEvent: NotificationEvent): void {
    if (notificationEvent.payload.read) return;

    const notif = this.buildNotification(notificationEvent);

    if (!notif) return;

    const toastOptions: ToastOptions = notif.avatarUrl ? { badge: { image: notif.avatarUrl } } : {};

    switch (notif.type) {
      case 'info':
        this.toast.info(notif.message, notif.title, toastOptions);
        break;
      case 'error':
        this.toast.error(notif.message, notif.title, toastOptions);
        break;
    }
  }

  private buildNotification(notificationEvent: NotificationEvent): RenderedNotification | null {
    const renderer = renderersByNotificationType[notificationEvent.payload.notification_type];

    return renderer ? renderer(notificationEvent.payload.data, this.intl || {}) : null;
  }
}

declare module '@ember/service' {
  interface Registry {
    'activity-watcher': ActivityWatcher;
  }
}
