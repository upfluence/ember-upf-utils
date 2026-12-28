import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

type ButtonArgs = {
  label: string;
  icon: string;
  square: boolean;
  function: any;
};

const BUTTON_ICON: { [index: string]: string } = {
  onView: 'far fa-eye',
  onEdit: 'far fa-pencil',
  onSelect: '',
  onRemove: 'far fa-trash'
};

const BUTTON_LABEL_KEY: { [index: string]: string | undefined } = {
  onSelect: 'upf_utils.product_row.button.select_label'
};

const BUTTON_SQUARE: { [index: string]: boolean } = {
  onView: true,
  onEdit: true,
  onSelect: false,
  onRemove: true
};

const COMPONENT_EVENT = ['onView', 'onEdit', 'onRemove', 'onSelect'];

interface UtilitiesProductRowArgs {
  product: any;
  selected?: boolean;
  plain?: boolean;
  selectedOption?: any;
  onView?(product: any): any;
  onEdit?(product: any): any;
  onSelect?(product: any): any;
  onRemove?(product: any): any;
}

export const DEFAULT_IMAGE_URL: string = '/assets/@upfluence/ember-upf-utils/images/upfluence-white-logo.svg';

export default class extends Component<UtilitiesProductRowArgs> {
  @service declare intl: any;
  @tracked loadingImageError: boolean = false;

  constructor(owner: any, args: UtilitiesProductRowArgs) {
    super(owner, args);
    assert('[Utils::ProducRow] The @product need to be provided', args.product);
  }

  get productImageUrl(): string {
    return this.args.product.imageUrl || DEFAULT_IMAGE_URL;
  }

  get isDefaultImg(): boolean {
    return this.productImageUrl === DEFAULT_IMAGE_URL || this.loadingImageError;
  }

  get productOptionLabel(): string {
    if (this.args.selectedOption)
      return this.intl.t('upf_utils.product_row.option_selected', {
        optionName: this.args.selectedOption.name
      });

    return this.args.product.productOptions.filter((po: any) => po.available).length > 1
      ? this.intl.t('upf_utils.product_row.product_options', {
          nbProductOptions: this.args.product.productOptions.filter((po: any) => po.available).length
        })
      : '';
  }

  get buttonParams(): ButtonArgs[] {
    const displayedButtons: ButtonArgs[] = [];
    COMPONENT_EVENT.forEach((methodArgument: string) => {
      if (typeof this.args[methodArgument as keyof UtilitiesProductRowArgs] === 'function')
        displayedButtons.push(
          this.createButtonArg(
            this.buttonLabel(methodArgument),
            BUTTON_ICON[methodArgument],
            BUTTON_SQUARE[methodArgument],
            methodArgument
          )
        );
    });

    return displayedButtons;
  }

  private buttonLabel(methodArgument: string): string {
    const key = BUTTON_LABEL_KEY[methodArgument];
    return key ? this.intl.t(key) : '';
  }

  createButtonArg(label: string, icon: string, square: boolean, callback: string): ButtonArgs {
    return {
      label,
      icon,
      square,
      function: this.args[callback as keyof UtilitiesProductRowArgs]
    };
  }

  @action
  imageLoadError(event: Event): void {
    if ((event.target as HTMLImageElement).src.includes(DEFAULT_IMAGE_URL)) return;
    (event.target as HTMLImageElement).src = DEFAULT_IMAGE_URL;
    this.loadingImageError = true;
  }
}
