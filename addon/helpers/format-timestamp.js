import { helper as buildHelper } from '@ember/component/helper';

import moment from 'moment';

const formatTimestamp = (timestamp) => moment.unix(timestamp).calendar();

const FormatTimestampHelper = buildHelper(formatTimestamp);

export { formatTimestamp };

export default FormatTimestampHelper;
