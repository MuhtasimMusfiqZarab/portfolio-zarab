
import moment from 'moment';

export const formatDate = (date?: string | Date | null, dateFormat = 'LL') =>
  date && moment(date).format(dateFormat)
